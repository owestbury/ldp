import { NextResponse } from 'next/server';

export const revalidate = 60;

export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Webhook URL not configured' },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(webhookUrl, { next: { revalidate: 60 } });
    if (!res.ok) {
      throw new Error('Failed to fetch from Google Sheets');
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error('Error loading players:', err);
    return NextResponse.json(
      { error: 'Could not load registered players' },
      { status: 500 }
    );
  }
}
