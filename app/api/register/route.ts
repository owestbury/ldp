// app/api/register/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'GOOGLE_SHEET_WEBHOOK_URL is not configured' },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();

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
      return NextResponse.json({ error: 'Invalid response from sheet webhook' }, { status: 502 });
    }

    if (!data.ok) {
      return NextResponse.json({ error: data.error || 'Webhook error' }, { status: 500 });
    }

    return NextResponse.json({ ok: true, tab: data.tab });
  } catch (err) {
    console.error('Register API error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
