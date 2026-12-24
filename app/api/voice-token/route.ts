import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const room = searchParams.get('room');
    const identity = searchParams.get('identity') || `user-${Math.random().toString(36).substring(7)}`;
    const language = searchParams.get('language') || 'en';

    try {
        const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.example.com';
        let url = `${baseUrl}/getToken`;

        // Append parameters if provided
        const queryParams = new URLSearchParams();
        if (room) queryParams.append('room', room);
        if (identity) queryParams.append('identity', identity);
        if (language) queryParams.append('language', language);

        if (queryParams.toString()) {
            url += `?${queryParams.toString()}`;
        }

        console.log('[VoiceTokenProxy] Fetching token from:', url);

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            cache: 'no-store'
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => 'No error body');
            console.error('[VoiceTokenProxy] Backend error:', response.status, errorText);
            return NextResponse.json(
                { error: 'Failed to fetch token from Backend API', status: response.status },
                { status: response.status }
            );
        }

        const data = await response.json();
        // The backend returns { "token": "..." } or similar
        return NextResponse.json(data);
    } catch (error) {
        console.error('[VoiceTokenProxy] Critical error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
