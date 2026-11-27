
const express = require('express');
const router = express.Router();

const {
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
} = require('../controllers/authController');

// Signup Email OTP APIs
router.post('/signup/send-otp', sendSignupOtp);
router.post('/signup/verify-otp', signup);
router.post('/signup', signup);

// Login API
router.post('/login', login);

// Current User Profile & Permissions API
router.get('/me', getMe);

// Forgot Password Email OTP APIs
router.post('/forgot-password/send-otp', sendForgotPasswordOtp);
router.post('/forgot-password/verify-otp', verifyForgotPasswordOtp);
router.post('/forgot-password/reset-password', resetPasswordWithOtp);

// Update Profile / Settings API
router.patch('/profile', updateProfile);

// Declare first / current login as Admin ID
router.post('/declare-admin', declareAdmin);

// Admin User Access & Permission Controls
router.get('/users', listUsers);
router.patch('/users/:id/role', updateUserRole);
router.patch('/users/:id/permissions', updateUserAccess);

module.exports = router;
