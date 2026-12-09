import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
    const { name, email, phone, subject, message } = body;
    if (typeof name !== 'string' || !name.trim() || name.length > 200 ||
        typeof email !== 'string' || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
        typeof message !== 'string' || !message.trim() || message.length > 10000 ||
        (phone != null && (typeof phone !== 'string' || phone.length > 100)) ||
        (subject != null && (typeof subject !== 'string' || subject.length > 200)) ||
        /[\r\n]/.test(name) || (subject && /[\r\n]/.test(subject))) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: 'Girgres Website <no-reply@girgres.com>',
      to: 'info@girgres.com',
      replyTo: email,
      subject: subject ? `Inquiry: ${subject}` : `New inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1C1C1A;">
          <div style="background: #1C1C1A; padding: 32px; text-align: center;">
            <h1 style="color: #C9A870; font-size: 24px; margin: 0; font-weight: 300; letter-spacing: 4px;">GIRGRES</h1>
            <p style="color: #6B6B6B; font-size: 11px; margin: 8px 0 0; letter-spacing: 2px; text-transform: uppercase;">New Website Inquiry</p>
          </div>

          <div style="padding: 40px 32px; background: #FAFAF8; border: 1px solid #E5E2DC;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC; width: 120px;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #C9A870;">Name</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 14px; color: #1C1C1A;">${escapeHtml(name)}</span>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #C9A870;">Email</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <a href="mailto:${escapeHtml(email)}" style="font-size: 14px; color: #1C1C1A;">${escapeHtml(email)}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #C9A870;">Phone</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 14px; color: #1C1C1A;">${escapeHtml(phone)}</span>
                </td>
              </tr>
              ` : ''}
              ${subject ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #C9A870;">Subject</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E5E2DC;">
                  <span style="font-size: 14px; color: #1C1C1A;">${escapeHtml(subject)}</span>
                </td>
              </tr>
              ` : ''}
            </table>

            <div style="margin-top: 32px;">
              <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #C9A870; margin: 0 0 12px;">Message</p>
              <p style="font-size: 14px; color: #4A4A48; line-height: 1.7; white-space: pre-wrap; margin: 0; padding: 20px; background: #F2EFE9; border-left: 2px solid #C9A870;">${escapeHtml(message)}</p>
            </div>

            <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E5E2DC; text-align: center;">
              <p style="font-size: 12px; color: #9A9890; margin: 0;">
                Reply directly to this email to respond to ${escapeHtml(name)}.
              </p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Email provider rejected inquiry');
      return NextResponse.json({ error: 'Failed to send message' }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error instanceof Error ? error.name : 'Unknown error');
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
