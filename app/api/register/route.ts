import { NextResponse } from 'next/server';

export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Missing GOOGLE_SHEET_WEBHOOK_URL environment variable.' },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'follow',
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      console.error('Apps Script GET returned non-JSON:', text.slice(0, 300));
      return NextResponse.json(
        { error: 'Invalid response from sheet webhook.' },
        { status: 502 }
      );
    }

    if (data.error) {
      return NextResponse.json(
        { error: data.error },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error('Register GET API error:', err);
    return NextResponse.json(
      { error: 'Could not load registered players.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Missing GOOGLE_SHEET_WEBHOOK_URL environment variable.' },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();

    // Validate Contact submissions
    if (body.type === 'contact') {
      if (!body.name || !body.email || !body.message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required.' },
          { status: 400 }
        );
      }
    } else if (body.type === 'volunteer') {
      // Validate Volunteer submissions
      if (!body.name || !body.email) {
        return NextResponse.json(
          { error: 'Name and email are required.' },
          { status: 400 }
        );
      }
    } else {
      // Validate Player Registration submissions
      const isLooking = Boolean(body.lookingForPartner);
      if (
        !body.name ||
        !body.email ||
        (!isLooking && !body.partner) ||
        !body.category ||
        !body.country
      ) {
        return NextResponse.json(
          { error: 'All required fields must be filled in.' },
          { status: 400 }
        );
      }

      if (isLooking && !body.partner) {
        body.partner = 'Looking for Partner';
      }
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      redirect: 'follow',
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      console.error('Apps Script returned non-JSON:', text.slice(0, 300));
      return NextResponse.json(
        { error: 'Invalid response from sheet webhook.' },
        { status: 502 }
      );
    }

    if (!data.ok) {
      return NextResponse.json(
        { error: data.error || 'Failed to save to Google Sheet.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, tab: data.tab });
  } catch (err) {
    console.error('Register API error:', err);
    return NextResponse.json(
      { error: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
}
