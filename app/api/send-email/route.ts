import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { subject, body: emailBody } = body;

    // Here is where we would actually use Resend, SendGrid, etc.
    // For now, we mock the email sending by logging it.
    console.log('\n--- MOCK EMAIL SENT ---');
    console.log(`Subject: ${subject}`);
    console.log(`Body:\n${emailBody}`);
    console.log('-----------------------\n');

    return NextResponse.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 });
  }
}
