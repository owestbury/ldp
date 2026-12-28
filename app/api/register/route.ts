import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, partner, category } = body;

        if (!name || !email || !partner || !category) {
            return NextResponse.json(
                { error: 'All fields are required.' },
                { status: 400 }
            );
        }

        const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
        if (!webhookUrl) {
            return NextResponse.json(
                { error: 'Missing GOOGLE_SHEET_WEBHOOK_URL environment variable.' },
                { status: 500 }
            );
        }

        const sheetRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, partner, category }),
            redirect: 'follow',
        });

        const responseText = await sheetRes.text();

        if (!sheetRes.ok) {
            console.error('Google Sheet webhook failed:', sheetRes.status, responseText);
            return NextResponse.json(
                { error: 'Failed to save to Google Sheet.', status: sheetRes.status },
                { status: 502 }
            );
        }


        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Register API error:', error);
        return NextResponse.json(
            { error: 'Server error. Please try again.' },
            { status: 500 }
        );
    }
}
