import { NextResponse } from 'next/server';

export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Webhook URL not configured' },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(webhookUrl, {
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
        { error: 'Invalid response from sheet webhook' },
        { status: 502 }
      );
    }

    if (data.error) {
      return NextResponse.json({ error: data.error }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error('Error loading players:', err);
    return NextResponse.json(
      { error: 'Could not load registered players' },
      { status: 500 }
    );
  }
}
