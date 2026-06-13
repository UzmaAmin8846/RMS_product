import nodemailer, { Transporter } from 'nodemailer';
import { env } from '../config/env';

/**
 * Lazily-created transporter. If SMTP credentials are not configured
 * (typical in local dev), emails are logged to the console instead of
 * being sent, so the app never crashes on a missing mail server.
 */
let transporter: Transporter | null = null;
const smtpConfigured = Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);

const getTransporter = (): Transporter | null => {
  if (!smtpConfigured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  }
  return transporter;
};

interface MailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

const sendMail = async (opts: MailOptions): Promise<void> => {
  const t = getTransporter();
  if (!t) {
    // eslint-disable-next-line no-console
    console.log('📧 [email disabled — would have sent]', {
      to: opts.to,
      subject: opts.subject,
      replyTo: opts.replyTo,
    });
    return;
  }
  await t.sendMail({ from: env.smtp.from, ...opts });
};

const baseLayout = (title: string, body: string): string => `
  <div style="font-family:Inter,Arial,sans-serif;background:#FDF2F8;padding:32px">
    <div style="max-width:560px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #f3d9e8">
      <div style="background:#0B1F3A;padding:24px 32px">
        <span style="color:#F9A8D4;font-weight:800;font-size:20px;letter-spacing:.5px">RMS</span>
        <span style="color:#fff;font-weight:600;font-size:14px;margin-left:8px">Road Management System</span>
      </div>
      <div style="padding:32px">
        <h1 style="color:#0B1F3A;font-size:20px;margin:0 0 16px">${title}</h1>
        ${body}
      </div>
      <div style="padding:16px 32px;background:#F8FAFC;color:#64748b;font-size:12px">
        © ${new Date().getFullYear()} Intelligent Systems Design — RMS
      </div>
    </div>
  </div>`;

export const emailService = {
  /** Notify the team of a new contact-form submission. */
  async sendContactNotification(payload: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    type: string;
  }): Promise<void> {
    const rows = [
      ['Name', payload.name],
      ['Email', payload.email],
      ['Phone', payload.phone || '—'],
      ['Company', payload.company || '—'],
      ['Type', payload.type],
      ['Subject', payload.subject],
    ]
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px;color:#6b7280">${k}</td><td style="padding:6px 12px;color:#0B1F3A;font-weight:600">${v}</td></tr>`,
      )
      .join('');
    await sendMail({
      to: env.smtp.contactNotifyEmail,
      replyTo: payload.email,
      subject: `New ${payload.type} enquiry: ${payload.subject}`,
      html: baseLayout(
        'New contact enquiry',
        `<table style="width:100%;border-collapse:collapse;margin-bottom:16px">${rows}</table>
         <p style="color:#0B1F3A;white-space:pre-wrap;line-height:1.6">${payload.message}</p>`,
      ),
    });
  },

  /** Acknowledge the visitor who submitted the contact form. */
  async sendContactAck(payload: { name: string; email: string }): Promise<void> {
    await sendMail({
      to: payload.email,
      subject: 'We received your message — RMS',
      html: baseLayout(
        `Thanks, ${payload.name}!`,
        `<p style="color:#374151;line-height:1.6">We've received your enquiry about the Road Management System and a member of our team will get back to you shortly.</p>
         <p style="color:#374151;line-height:1.6">— The RMS Team</p>`,
      ),
    });
  },

  /** Welcome a newly-registered user. */
  async sendWelcome(payload: { name: string; email: string }): Promise<void> {
    await sendMail({
      to: payload.email,
      subject: 'Welcome to RMS',
      html: baseLayout(
        `Welcome, ${payload.name}!`,
        `<p style="color:#374151;line-height:1.6">Your RMS account is ready. You can now sign in to explore the platform.</p>`,
      ),
    });
  },
};
