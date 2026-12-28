import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const isEmailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

const createTransporter = () => {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (host) {
    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  }

  // Default to Gmail SMTP (works cleanly with a Gmail App Password)
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
};

export const sendInquiryNotification = async ({ name, email, subject, message, recipientEmail }) => {
  if (!isEmailConfigured()) {
    console.warn(
      'Email notification skipped: SMTP_USER and SMTP_PASS are not configured in .env.'
    );
    return { sent: false, reason: 'not_configured' };
  }

  const toEmail =
    process.env.NOTIFY_EMAIL?.trim() ||
    recipientEmail?.trim() ||
    process.env.SMTP_USER?.trim();

  if (!toEmail) {
    return { sent: false, reason: 'missing_recipient' };
  }

  const fromEmail = process.env.SMTP_FROM?.trim() || `"Portfolio Inquiry" <${process.env.SMTP_USER.trim()}>`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
  const sentAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const transporter = createTransporter();

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: `${name.replace(/[\r\n"]/g, '')} <${email}>`,
    subject: `Portfolio Inquiry: ${subject}`,
    text: [
      `New inquiry received on your portfolio`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Received: ${sentAt} IST`,
      ``,
      `Message:`,
      message,
    ].join('\n'),
    html: `
      <div style="margin:0;padding:24px;background:#060911;font-family:'Segoe UI',Arial,sans-serif;color:#e2e8f0;">
        <div style="max-width:620px;margin:0 auto;background:#0b1222;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
          <div style="padding:20px 24px;background:linear-gradient(90deg,#0891b2,#4f46e5);">
            <h2 style="margin:0;font-size:18px;color:#ffffff;">New Portfolio Inquiry</h2>
            <p style="margin:4px 0 0;font-size:12px;color:#e0f2fe;">Received on ${escapeHtml(sentAt)} IST</p>
          </div>
          <div style="padding:24px;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr>
                <td style="padding:8px 0;color:#94a3b8;width:90px;"><strong>Name:</strong></td>
                <td style="padding:8px 0;color:#f8fafc;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#94a3b8;"><strong>Email:</strong></td>
                <td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#22d3ee;text-decoration:none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#94a3b8;"><strong>Subject:</strong></td>
                <td style="padding:8px 0;color:#f8fafc;">${safeSubject}</td>
              </tr>
            </table>
            <div style="margin-top:20px;padding:16px;background:#060911;border:1px solid #1e293b;border-radius:12px;font-size:14px;line-height:1.65;color:#cbd5e1;">
              ${safeMessage}
            </div>
            <div style="margin-top:22px;">
              <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}"
                 style="display:inline-block;padding:10px 20px;background:#06b6d4;color:#060911;font-weight:600;font-size:13px;border-radius:10px;text-decoration:none;">
                Reply to ${safeName}
              </a>
            </div>
          </div>
        </div>
      </div>
    `,
  });

  return { sent: true };
};
