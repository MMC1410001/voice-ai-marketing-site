import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 465,
  secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request: Request) {
  console.log('--- Contact API Hit ---');
  try {
    const body = await request.json();
    const { name, email, phone, company, service, message, countryCode } = body;
    console.log('Request Body:', body);
    console.log('SMTP Config Present:', !!process.env.SMTP_USER);

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, Email, and Phone are required' },
        { status: 400 }
      );
    }

    console.log('Attempting to send email via Nodemailer...');

    const mailOptions = {
      from: `"Acmevoice" <${process.env.SMTP_USER}>`,
      to: 'user@example.com',
      subject: `New Lead: ${name} from ${company || 'N/A'}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 20px auto; border: 1px solid #eee; border-radius: 10px; padding: 20px; color: #333;">
          <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">New Contact Form Submission</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 30%;">Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${countryCode} ${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Company:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${company || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Service Interested:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; text-transform: capitalize;">${service || 'N/A'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #f9fafb; border-radius: 8px;">
            <p style="font-weight: bold; margin-bottom: 10px;">Message:</p>
            <p style="white-space: pre-wrap; line-height: 1.5;">${message || 'No message provided.'}</p>
          </div>
          
          <hr style="border:none;border-top:1px solid #eee;margin:20px 0" />
            <p style="color:#666;font-size:12px">
            This email was sent from the Acmevoice Contact Form.
            </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log('Nodemailer Success:', info.messageId);
    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: any) {
    console.error('Nodemailer Error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
