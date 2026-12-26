// import { NextResponse } from 'next/server';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(request: Request) {
//   try {
//     const { name, email, role, message } = await request.json();

//     // Send email notification to organizers & confirmation to volunteer
//     await resend.emails.send({
//       from: 'London Deaf Padel <onboarding@resend.dev>',
//       to: [email, 'organizer@londondeafpadel.com'],
//       subject: 'New Volunteer Sign-Up - London International Padel 2027',
//       html: `
//         <h2>New Volunteer Registration</h2>
//         <p>Hi <strong>${name}</strong>,</p>
//         <p>Thank you for signing up to volunteer for the <strong>London International Padel 2027</strong> tournament!</p>
//         <p><strong>Preferred Role:</strong> ${role}</p>
//         <p><strong>Message / Notes:</strong> ${message || 'None provided'}</p>
//         <br/>
//         <p>We will be in touch with you soon regarding orientation and schedules.</p>
//       `,
//     });

//     return NextResponse.json({ success: true }, { status: 200 });
//   } catch (error) {
//     console.error('Email error:', error);
//     return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
//   }
// }
