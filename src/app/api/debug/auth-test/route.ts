import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        // Test the /api/auth/me endpoint directly
        const response = await fetch(new URL('/api/auth/me', req.url), {
            headers: {
                'Cookie': req.headers.get('Cookie') || '',
            },
        });
        
        const data = await response.json();
        
        return NextResponse.json({
            status: response.status,
            data: data,
            cookies: req.headers.get('Cookie'),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        return NextResponse.json({
            error: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date().toISOString()
        }, { status: 500 });
    }
}
