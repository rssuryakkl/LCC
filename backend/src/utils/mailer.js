const net = require('net');
const tls = require('tls');

const createMailerError = (message, code) => {
  const err = new Error(message);
  err.code = code;
  return err;
};

/**
 * Minimal zero-dependency SMTP client supporting implicit TLS (port 465)
 * and STARTTLS (port 587 / 25). Reads SMTP settings from environment variables.
 */
const sendEmail = ({ to, subject, text, html }) => {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const useImplicitTls =
    process.env.SMTP_SECURE !== undefined
      ? String(process.env.SMTP_SECURE).toLowerCase() === 'true'
      : port === 465;
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const from = (process.env.SMTP_FROM || user).trim();

  if (!user || !pass) {
    return Promise.reject(
      createMailerError(
        'Email service is not configured. Please set SMTP_USER and SMTP_PASS in backend/.env and restart the server.',
        'SMTP_NOT_CONFIGURED'
      )
    );
  }

  return new Promise((resolve, reject) => {
    let socket = useImplicitTls
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });

    let settled = false;
    let buffer = '';
    let pendingWaiter = null;

    const overallTimer = setTimeout(() => {
      finishError(new Error('Email server took too long to respond (timeout). Please try again.'));
    }, 15000);

    const cleanupPending = (err) => {
      if (pendingWaiter) {
        const w = pendingWaiter;
        pendingWaiter = null;
        w.reject(err);
      }
    };

    const finishError = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(overallTimer);
      cleanupPending(err);
      try {
        socket.destroy();
      } catch {
        // ignore destroy errors
      }
      reject(err);
    };

    const finishSuccess = () => {
      if (settled) return;
      settled = true;
      clearTimeout(overallTimer);
      pendingWaiter = null;
      try {
        socket.end();
      } catch {
        // ignore end errors
      }
      resolve(true);
    };

    const onData = (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line) continue;
        // Multi-line SMTP responses have '-' at index 3; final line has ' ' or ends at 3 chars
        if (/^\d{3}(\s|$)/.test(line)) {
          const code = Number(line.slice(0, 3));
          const waiter = pendingWaiter;
          if (waiter) {
            pendingWaiter = null;
            waiter.resolve({ code, line });
          }
        }
      }
    };

    const attachHandlers = (sock) => {
      sock.setTimeout(12000);
      sock.on('data', onData);
      sock.on('error', (err) => finishError(err));
      sock.on('timeout', () => finishError(new Error('SMTP connection timed out')));
      sock.on('close', () => {
        if (!settled) {
          finishError(new Error('SMTP connection closed unexpectedly before completing send.'));
        }
      });
    };

    const readResponse = () =>
      new Promise((res, rej) => {
        pendingWaiter = { resolve: res, reject: rej };
      });

    const sendCmd = async (cmd, expectedCodes) => {
      const responsePromise = readResponse();
      socket.write(`${cmd}\r\n`);
      const res = await responsePromise;
      if (!expectedCodes.includes(res.code)) {
        throw new Error(`SMTP error (${res.code}): ${res.line}`);
      }
      return res;
    };

    attachHandlers(socket);

    (async () => {
      const greeting = await readResponse();
      if (greeting.code !== 220) {
        throw new Error(`Unexpected SMTP greeting (${greeting.code}): ${greeting.line}`);
      }

      const ehloDomain = host.replace(/[^a-zA-Z0-9.-]/g, '') || 'localhost';
      await sendCmd(`EHLO ${ehloDomain}`, [250]);

      if (!useImplicitTls) {
        await sendCmd('STARTTLS', [220]);
        socket.removeAllListeners('data');
        socket.removeAllListeners('error');
        socket.removeAllListeners('timeout');
        socket.removeAllListeners('close');
        socket = tls.connect({ socket, servername: host });
        buffer = '';
        attachHandlers(socket);
        await sendCmd(`EHLO ${ehloDomain}`, [250]);
      }

      await sendCmd('AUTH LOGIN', [334]);
      await sendCmd(Buffer.from(user, 'utf8').toString('base64'), [334]);
      await sendCmd(Buffer.from(pass, 'utf8').toString('base64'), [235]);

      await sendCmd(`MAIL FROM:<${user}>`, [250]);
      await sendCmd(`RCPT TO:<${to}>`, [250, 251]);
      await sendCmd('DATA', [354]);

      const boundary = `----lcc_otp_${Date.now().toString(36)}`;
      const safeBody = [
        `From: "1:1:1 LCC Warehouse" <${from}>`,
        `To: <${to}>`,
        `Subject: ${subject}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="utf-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        text || '',
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="utf-8"',
        'Content-Transfer-Encoding: 8bit',
        '',
        html || text || '',
        '',
        `--${boundary}--`
      ]
        .join('\r\n')
        .replace(/\r\n\./g, '\r\n..');

      const dataDone = readResponse();
      socket.write(`${safeBody}\r\n.\r\n`);
      const dataRes = await dataDone;
      if (dataRes.code !== 250) {
        throw new Error(`SMTP DATA rejected (${dataRes.code}): ${dataRes.line}`);
      }

      try {
        socket.write('QUIT\r\n');
      } catch {
        // ignore QUIT errors after message acceptance
      }
      finishSuccess();
    })().catch(finishError);
  });
};

module.exports = { sendEmail };
