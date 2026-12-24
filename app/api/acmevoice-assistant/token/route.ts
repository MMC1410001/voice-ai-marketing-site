import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const identity = searchParams.get('identity') || `user-${Math.random().toString(36).substring(7)}`;
    const name = searchParams.get('name') || 'User';
    const room = searchParams.get('room') || 'acmevoice-assistant';
    const language = searchParams.get('language') || 'en';

    try {
        const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL_SAUDI || 'https://api.example.com';
        console.log(`[AcmevoiceAssistantAPI] Generating token for language: ${language} using backend: ${baseUrl}`);

        const url = new URL(`${baseUrl}/getToken`);
        url.searchParams.append('identity', identity);
        url.searchParams.append('name', name);
        url.searchParams.append('room', room);
        url.searchParams.append('language', language);

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return NextResponse.json(
                { error: 'Failed to fetch token from Acmevoice API', details: errorData },
                { status: response.status }
            );
        }

        const data = await response.json();
        // The API returns either a string or an object with a token field
        const token = typeof data === 'string' ? data : data.token;

        if (!token) {
            console.error('[AcmevoiceAssistantAPI] No token found in API response:', data); // Added console.error for missing token
            return NextResponse.json(
                { error: 'No token found in Acmevoice API response', data },
                { status: 500 }
            );
        }

        return NextResponse.json({ token });
    } catch (error) {
        console.error('Error fetching Acmevoice token:', error);
        return NextResponse.json(
            { error: 'Internal server error', details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
