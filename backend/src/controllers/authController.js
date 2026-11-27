const User = require('../models/User');
const EmailOtp = require('../models/EmailOtp');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { sendEmail } = require('../utils/mailer');
const { resolveAuthenticatedUser } = require('../middleware/authMiddleware');
const {
    VALID_ROLES,
    DEFAULT_ROLE_PERMISSIONS,
    getDefaultPermissionsForRole,
    normalizePermissions,
    hasPermission
} = require('../utils/permissions');

const hashValue = (val) =>
    crypto.createHash('sha256').update(String(val)).digest('hex');

const safeEqualHex = (hexA, hexB) => {
    if (!hexA || !hexB || hexA.length !== hexB.length) return false;
    try {
        return crypto.timingSafeEqual(Buffer.from(hexA, 'hex'), Buffer.from(hexB, 'hex'));
    } catch {
        return false;
    }
};

const buildOtpEmailContent = ({ heading, name, message, otp, subject }) => {
    const safeName = name || 'User';
    const text =
        `Hello ${safeName},\n\n` +
        `${message}: ${otp}\n\n` +
        `This code expires in 10 minutes. If you did not request this, please ignore this email.\n`;
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-top: 5px solid #F9E662; border-radius: 12px; padding: 24px; color: #1e293b;">
          <h2 style="margin: 0 0 12px; color: #0b3b60;">${heading}</h2>
          <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.5;">Hello <strong>${safeName}</strong>,</p>
          <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.5;">${message}:</p>
          <div style="background: #fff8dc; border: 1px solid #f2dfa0; border-radius: 10px; padding: 14px; text-align: center; font-size: 28px; font-weight: 800; letter-spacing: 6px; color: #0b3b60; margin-bottom: 16px;">
            ${otp}
          </div>
          <p style="margin: 0; font-size: 12.5px; color: #64748b;">This OTP expires in 10 minutes. If you did not request this, you can safely ignore this email.</p>
        </div>
    `;
    return { subject, text, html };
};

const parseAndValidateSignup = async (body = {}) => {
    const fullName = (body.fullName || body.name || '').trim();
    const username = (body.username || '').trim().toLowerCase();
    const email = (body.email || '').trim().toLowerCase();
    const mobileNumber = (body.mobileNumber || body.mobile || '').trim();
    const password = body.password || body.createPassword || '';
    const confirmPassword = body.confirmPassword;

    if (!fullName || !username || !email || !mobileNumber || !password) {
        return { ok: false, statusCode: 400, message: 'All fields are required' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { ok: false, statusCode: 400, message: 'Please enter a valid email address' };
    }

    const mobileRegex = /^\d{10,15}$/;
    if (!mobileRegex.test(mobileNumber)) {
        return { ok: false, statusCode: 400, message: 'Please enter a valid 10-digit mobile number' };
    }

    if (password.length < 8) {
        return { ok: false, statusCode: 400, message: 'Password must contain at least 8 characters' };
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
        return { ok: false, statusCode: 400, message: 'Passwords do not match' };
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
        return { ok: false, statusCode: 409, message: 'Username already exists' };
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
        return { ok: false, statusCode: 409, message: 'Email already exists' };
    }

    return {
        ok: true,
        data: { fullName, username, email, mobileNumber, password }
    };
};

const issueAuthToken = (user) =>
    jwt.sign(
        { userId: user._id, username: user.username, role: user.role || 'user' },
        process.env.JWT_SECRET || 'secret123',
        { expiresIn: '1d' }
    );

const formatUserResponse = (user) => {
    const role = VALID_ROLES.includes(String(user.role || '').toLowerCase())
        ? String(user.role).toLowerCase()
        : 'user';
    return {
        id: user._id,
        fullName: user.fullName || user.name,
        name: user.name || user.fullName,
        username: user.username,
        email: user.email,
        mobileNumber: user.mobileNumber,
        role,
        isActive: user.isActive !== false,
        permissions: normalizePermissions(user.permissions, role),
        isEmailVerified: Boolean(user.isEmailVerified),
        createdAt: user.createdAt
    };
};

// Signup Step 1: Validate fields and send 6-digit OTP to email
const sendSignupOtp = async (req, res) => {
    try {
        const validation = await parseAndValidateSignup(req.body);
        if (!validation.ok) {
            return res.status(validation.statusCode).json({
                success: false,
                message: validation.message
            });
        }

        const { fullName, email } = validation.data;
        const otp = String(crypto.randomInt(100000, 1000000));

        await EmailOtp.findOneAndUpdate(
            { email, purpose: 'signup' },
            {
                email,
                purpose: 'signup',
                otpHash: hashValue(otp),
                attempts: 0,
                expiresAt: new Date(Date.now() + 10 * 60 * 1000)
            },
            { upsert: true, new: true }
        );

        const emailPayload = buildOtpEmailContent({
            heading: 'Verify Your Email',
            name: fullName,
            message: 'Use this 6-digit OTP to verify your email and complete your 1:1:1 LCC Warehouse registration',
            otp,
            subject: 'Email Verification OTP - 1:1:1 LCC Warehouse'
        });

        try {
            await sendEmail({ to: email, ...emailPayload });
        } catch (mailError) {
            await EmailOtp.deleteOne({ email, purpose: 'signup' });
            const statusCode = mailError.code === 'SMTP_NOT_CONFIGURED' ? 503 : 500;
            return res.status(statusCode).json({
                success: false,
                message:
                    mailError.code === 'SMTP_NOT_CONFIGURED'
                        ? mailError.message
                        : `Failed to send verification OTP email: ${mailError.message}`
            });
        }

        return res.status(200).json({
            success: true,
            message: `A 6-digit verification OTP has been sent to ${email}`
        });
    } catch (error) {
        console.error('Send Signup OTP Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to send verification OTP'
        });
    }
};

// Signup Step 2: Verify OTP and Create User Account
const signup = async (req, res) => {
    try {
        const body = req.body || {};
        const otp = String(body.otp || '').trim();

        if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter the 6-digit OTP sent to your email'
            });
        }

        const validation = await parseAndValidateSignup(body);
        if (!validation.ok) {
            return res.status(validation.statusCode).json({
                success: false,
                message: validation.message
            });
        }

        const { fullName, username, email, mobileNumber, password } = validation.data;

        const otpRecord = await EmailOtp.findOne({ email, purpose: 'signup' });
        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: 'No active OTP found for this email. Please click Send OTP again.'
            });
        }

        if (otpRecord.expiresAt.getTime() < Date.now()) {
            await EmailOtp.deleteOne({ _id: otpRecord._id });
            return res.status(400).json({
                success: false,
                message: 'OTP has expired. Please request a new OTP.'
            });
        }

        if ((otpRecord.attempts || 0) >= 5) {
            await EmailOtp.deleteOne({ _id: otpRecord._id });
            return res.status(429).json({
                success: false,
                message: 'Too many invalid OTP attempts. Please request a new OTP.'
            });
        }

        if (!safeEqualHex(hashValue(otp), otpRecord.otpHash)) {
            otpRecord.attempts = (otpRecord.attempts || 0) + 1;
            await otpRecord.save();
            return res.status(400).json({
                success: false,
                message: 'Invalid OTP. Please check your email and try again.'
            });
        }

        await EmailOtp.deleteOne({ _id: otpRecord._id });

        // Create verified user
        const newUser = new User({
            name: fullName,
            fullName,
            username,
            email,
            mobileNumber,
            password,
            role: 'user',
            isActive: true,
            permissions: getDefaultPermissionsForRole('user'),
            isEmailVerified: true
        });

        await newUser.save();

        const token = issueAuthToken(newUser);

        return res.status(201).json({
            success: true,
            message: 'Email verified and account created successfully',
            token,
            user: formatUserResponse(newUser)
        });

    } catch (error) {
        console.error('Signup Error:', error);

        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0] || 'field';
            return res.status(409).json({
                success: false,
                message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message || 'Internal server error'
        });
    }
};

// User Login
const login = async (req, res) => {
    try {
        const body = req.body || {};
        const username = (body.username || body.email || '').trim().toLowerCase();
        const password = body.password || '';

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required'
            });
        }

        const user = await User.findOne({
            $or: [
                { username: username },
                { email: username }
            ]
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        if (user.isActive === false) {
            return res.status(403).json({
                success: false,
                message: 'Your account access has been disabled by an Administrator.'
            });
        }

        const token = issueAuthToken(user);

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: formatUserResponse(user)
        });
    } catch (error) {
        console.error('Login Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Internal server error'
        });
    }
};

// Get current authenticated user profile + permissions + role templates
const getMe = async (req, res) => {
    try {
        const auth = await resolveAuthenticatedUser(req, false);
        if (!auth.ok) {
            return res.status(auth.statusCode).json({
                success: false,
                message: auth.message
            });
        }

        return res.status(200).json({
            success: true,
            user: formatUserResponse(auth.user),
            roleTemplates: DEFAULT_ROLE_PERMISSIONS
        });
    } catch (error) {
        console.error('Get Me Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to load profile'
        });
    }
};

// Update Profile / Change Password
const updateProfile = async (req, res) => {
    try {
        const auth = await resolveAuthenticatedUser(req, true);
        if (!auth.ok) {
            return res.status(auth.statusCode).json({
                success: false,
                message: auth.message
            });
        }
        const user = auth.user;

        const body = req.body || {};
        if (body.fullName !== undefined) {
            const fullName = String(body.fullName).trim();
            if (!fullName) {
                return res.status(400).json({
                    success: false,
                    message: 'Full name cannot be empty'
                });
            }
            user.fullName = fullName;
            user.name = fullName;
        }

        if (body.email !== undefined) {
            const email = String(body.email).trim().toLowerCase();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: 'Please enter a valid email address'
                });
            }
            if (email !== user.email) {
                const dup = await User.findOne({ email, _id: { $ne: user._id } });
                if (dup) {
                    return res.status(409).json({
                        success: false,
                        message: 'Email already exists'
                    });
                }
                user.email = email;
            }
        }

        if (body.mobileNumber !== undefined) {
            const mobileNumber = String(body.mobileNumber).trim();
            if (!/^\d{10,15}$/.test(mobileNumber)) {
                return res.status(400).json({
                    success: false,
                    message: 'Please enter a valid 10 to 15 digit mobile number'
                });
            }
            user.mobileNumber = mobileNumber;
        }

        if (body.newPassword !== undefined && body.newPassword !== '') {
            const currentPassword = String(body.currentPassword || '');
            const newPassword = String(body.newPassword || '');
            const confirmPassword = body.confirmPassword;

            if (!currentPassword) {
                return res.status(400).json({
                    success: false,
                    message: 'Current password is required to set a new password'
                });
            }
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Current password is incorrect'
                });
            }
            if (newPassword.length < 8) {
                return res.status(400).json({
                    success: false,
                    message: 'New password must contain at least 8 characters'
                });
            }
            if (confirmPassword !== undefined && newPassword !== String(confirmPassword)) {
                return res.status(400).json({
                    success: false,
                    message: 'New passwords do not match'
                });
            }
            user.password = newPassword;
        }

        await user.save();

        return res.status(200).json({
            success: true,
            message: body.newPassword ? 'Password updated successfully' : 'Profile updated successfully',
            user: formatUserResponse(user)
        });
    } catch (error) {
        console.error('Update Profile Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to update settings'
        });
    }
};

// Declare current logged-in user as Admin ID (allowed when no admin exists yet)
const declareAdmin = async (req, res) => {
    try {
        const auth = await resolveAuthenticatedUser(req, false);
        if (!auth.ok) {
            return res.status(auth.statusCode).json({
                success: false,
                message: auth.message
            });
        }

        const user = auth.user;
        if (user.role === 'admin') {
            return res.status(200).json({
                success: true,
                message: `${user.username} is already declared as Admin ID with full control access`,
                token: issueAuthToken(user),
                user: formatUserResponse(user)
            });
        }

        const existingAdminCount = await User.countDocuments({ role: 'admin' });
        if (existingAdminCount > 0) {
            return res.status(403).json({
                success: false,
                message: 'An Admin ID already exists. Ask an existing Admin to grant you admin access.'
            });
        }

        user.role = 'admin';
        user.isActive = true;
        user.permissions = getDefaultPermissionsForRole('admin');
        await user.save();

        return res.status(200).json({
            success: true,
            message: `Admin ID activated for ${user.username}. All controls are now accessible.`,
            token: issueAuthToken(user),
            user: formatUserResponse(user)
        });
    } catch (error) {
        console.error('Declare Admin Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to activate Admin ID'
        });
    }
};

// List all users (Requires Settings View permission)
const listUsers = async (req, res) => {
    try {
        const auth = await resolveAuthenticatedUser(req, false);
        if (!auth.ok) {
            return res.status(auth.statusCode).json({
                success: false,
                message: auth.message
            });
        }

        if (!hasPermission(auth.user, 'settings', 'view')) {
            return res.status(403).json({
                success: false,
                message: 'Settings View permission is required to view user access settings'
            });
        }

        const users = await User.find({}).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            users: users.map(formatUserResponse),
            roleTemplates: DEFAULT_ROLE_PERMISSIONS
        });
    } catch (error) {
        console.error('List Users Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to load users'
        });
    }
};

// Update user role, status, and module permissions (Requires Settings Edit permission)
const updateUserAccess = async (req, res) => {
    try {
        const auth = await resolveAuthenticatedUser(req, false);
        if (!auth.ok) {
            return res.status(auth.statusCode).json({
                success: false,
                message: auth.message
            });
        }

        if (!hasPermission(auth.user, 'settings', 'edit')) {
            return res.status(403).json({
                success: false,
                message: 'Settings Edit permission is required to update user roles and permissions'
            });
        }

        const targetId = req.params.id;
        const targetUser = await User.findById(targetId);
        if (!targetUser) {
            return res.status(404).json({
                success: false,
                message: 'Target user not found'
            });
        }

        const body = req.body || {};
        const nextRole =
            body.role !== undefined
                ? String(body.role).trim().toLowerCase()
                : String(targetUser.role || 'user').toLowerCase();

        if (!VALID_ROLES.includes(nextRole)) {
            return res.status(400).json({
                success: false,
                message: 'Role must be "user", "manager", or "admin"'
            });
        }

        const nextIsActive =
            body.isActive !== undefined ? Boolean(body.isActive) : targetUser.isActive !== false;

        const isSelf = String(targetUser._id) === String(auth.user._id);
        if (isSelf && !nextIsActive) {
            return res.status(400).json({
                success: false,
                message: 'You cannot disable your own active Admin account.'
            });
        }

        if (targetUser.role === 'admin' && (nextRole !== 'admin' || !nextIsActive)) {
            const activeAdminCount = await User.countDocuments({
                role: 'admin',
                isActive: { $ne: false }
            });
            if (activeAdminCount <= 1) {
                return res.status(400).json({
                    success: false,
                    message: 'At least one active Admin account must remain.'
                });
            }
        }

        const basePermissions =
            body.permissions !== undefined
                ? body.permissions
                : body.role !== undefined && body.role !== targetUser.role
                  ? getDefaultPermissionsForRole(nextRole)
                  : targetUser.permissions;

        const normalizedNextPerms = normalizePermissions(basePermissions, nextRole);
        if (
            isSelf &&
            (!normalizedNextPerms.settings?.enabled ||
                !normalizedNextPerms.settings?.view ||
                !normalizedNextPerms.settings?.edit)
        ) {
            return res.status(400).json({
                success: false,
                message: 'You cannot remove Settings View/Edit access from your own active account.'
            });
        }

        targetUser.role = nextRole;
        targetUser.isActive = nextIsActive;
        targetUser.permissions = normalizedNextPerms;
        targetUser.markModified('permissions');
        await targetUser.save();

        return res.status(200).json({
            success: true,
            message: `Permissions and role updated for ${targetUser.fullName || targetUser.username}`,
            user: formatUserResponse(targetUser),
            ...(isSelf ? { token: issueAuthToken(targetUser) } : {})
        });
    } catch (error) {
        console.error('Update User Access Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to update user permissions'
        });
    }
};

// Backwards-compatible role toggle handler
const updateUserRole = updateUserAccess;

// Forgot Password Step 1: Send 6-digit OTP to registered email
const sendForgotPasswordOtp = async (req, res) => {
    try {
        const email = String(req.body?.email || '').trim().toLowerCase();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid registered email address'
            });
        }

        const user = await User.findOne({ email }).select(
            '+resetOtpHash +resetOtpExpiresAt +resetOtpAttempts'
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'No account found with that email address'
            });
        }

        const otp = String(crypto.randomInt(100000, 1000000));
        user.resetOtpHash = hashValue(otp);
        user.resetOtpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        user.resetOtpAttempts = 0;
        user.resetTokenHash = '';
        user.resetTokenExpiresAt = null;
        await user.save();

        const displayName = user.fullName || user.name || user.username || 'User';
        const emailPayload = buildOtpEmailContent({
            heading: 'Password Reset OTP',
            name: displayName,
            message: 'Use the verification code below to reset your 1:1:1 LCC Warehouse password',
            otp,
            subject: 'Password Reset OTP - 1:1:1 LCC Warehouse'
        });

        try {
            await sendEmail({ to: user.email, ...emailPayload });
        } catch (mailError) {
            user.resetOtpHash = '';
            user.resetOtpExpiresAt = null;
            user.resetOtpAttempts = 0;
            await user.save();

            const statusCode = mailError.code === 'SMTP_NOT_CONFIGURED' ? 503 : 500;
            return res.status(statusCode).json({
                success: false,
                message:
                    mailError.code === 'SMTP_NOT_CONFIGURED'
                        ? mailError.message
                        : `Failed to send OTP email: ${mailError.message}`
            });
        }

        return res.status(200).json({
            success: true,
            message: `A 6-digit OTP has been sent to ${user.email}`
        });
    } catch (error) {
        console.error('Send Forgot OTP Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to send OTP'
        });
    }
};

// Forgot Password Step 2: Verify 6-digit OTP
const verifyForgotPasswordOtp = async (req, res) => {
    try {
        const email = String(req.body?.email || '').trim().toLowerCase();
        const otp = String(req.body?.otp || '').trim();

        if (!email || !/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid registered email and 6-digit OTP'
            });
        }

        const user = await User.findOne({ email }).select(
            '+resetOtpHash +resetOtpExpiresAt +resetOtpAttempts +resetTokenHash +resetTokenExpiresAt'
        );

        if (!user || !user.resetOtpHash || !user.resetOtpExpiresAt) {
            return res.status(400).json({
                success: false,
                message: 'No active OTP request found. Please request a new OTP.'
            });
        }

        if (user.resetOtpExpiresAt.getTime() < Date.now()) {
            user.resetOtpHash = '';
            user.resetOtpExpiresAt = null;
            user.resetOtpAttempts = 0;
            await user.save();
            return res.status(400).json({
                success: false,
                message: 'OTP has expired. Please request a new OTP.'
            });
        }

        if ((user.resetOtpAttempts || 0) >= 5) {
            user.resetOtpHash = '';
            user.resetOtpExpiresAt = null;
            await user.save();
            return res.status(429).json({
                success: false,
                message: 'Too many invalid OTP attempts. Please request a new OTP.'
            });
        }

        const providedHash = hashValue(otp);
        if (!safeEqualHex(providedHash, user.resetOtpHash)) {
            user.resetOtpAttempts = (user.resetOtpAttempts || 0) + 1;
            await user.save();
            return res.status(400).json({
                success: false,
                message: 'Invalid OTP. Please check your email and try again.'
            });
        }

        const resetToken = crypto.randomBytes(24).toString('hex');
        user.resetOtpHash = '';
        user.resetOtpExpiresAt = null;
        user.resetOtpAttempts = 0;
        user.resetTokenHash = hashValue(resetToken);
        user.resetTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'OTP verified! Please enter your new password.',
            resetToken
        });
    } catch (error) {
        console.error('Verify Forgot OTP Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to verify OTP'
        });
    }
};

// Forgot Password Step 3: Reset Password using verified resetToken
const resetPasswordWithOtp = async (req, res) => {
    try {
        const email = String(req.body?.email || '').trim().toLowerCase();
        const resetToken = String(req.body?.resetToken || '').trim();
        const newPassword = String(req.body?.newPassword || '');
        const confirmPassword = req.body?.confirmPassword;

        if (!email || !resetToken) {
            return res.status(400).json({
                success: false,
                message: 'Email and verified reset session are required'
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'New password must contain at least 8 characters'
            });
        }

        if (confirmPassword !== undefined && newPassword !== String(confirmPassword)) {
            return res.status(400).json({
                success: false,
                message: 'Passwords do not match'
            });
        }

        const user = await User.findOne({ email }).select(
            '+password +resetTokenHash +resetTokenExpiresAt'
        );

        if (!user || !user.resetTokenHash || !user.resetTokenExpiresAt) {
            return res.status(400).json({
                success: false,
                message: 'Reset session is missing or already used. Please verify OTP again.'
            });
        }

        if (user.resetTokenExpiresAt.getTime() < Date.now()) {
            user.resetTokenHash = '';
            user.resetTokenExpiresAt = null;
            await user.save();
            return res.status(400).json({
                success: false,
                message: 'Reset session expired. Please request a new OTP.'
            });
        }

        if (!safeEqualHex(hashValue(resetToken), user.resetTokenHash)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid reset session. Please verify OTP again.'
            });
        }

        user.password = newPassword;
        user.resetTokenHash = '';
        user.resetTokenExpiresAt = null;
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Password reset successfully! Please log in with your new password.',
            username: user.username
        });
    } catch (error) {
        console.error('Reset Password Error:', error);
        return res.status(500).json({
            success: false,
            message: error.message || 'Failed to reset password'
        });
    }
};

module.exports = {
    sendSignupOtp,
    signup,
    login,
    getMe,
    updateProfile,
    declareAdmin,
    listUsers,
    updateUserRole,
    updateUserAccess,
    sendForgotPasswordOtp,
    verifyForgotPasswordOtp,
    resetPasswordWithOtp
};
