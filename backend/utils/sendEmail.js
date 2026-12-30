import nodemailer from 'nodemailer';
export async function sendEnquiryNotification(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !NOTIFY_EMAIL) return;
  const transporter = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await transporter.sendMail({ from: EMAIL_FROM || SMTP_USER, to: NOTIFY_EMAIL, replyTo: enquiry.email, subject: `New website enquiry from ${enquiry.name}`, text: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || '-'}\nService: ${enquiry.service || '-'}\n\n${enquiry.message}` });
}
