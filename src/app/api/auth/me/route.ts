import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import User from '@/lib/user.model';
import { verifyToken } from '@/lib/jwt';

interface JwtPayload {
    userId: string;
    email: string;
    role: string;
    [key: string]: unknown;
}

export async function GET(req: NextRequest) {
    await dbConnect();
    try {
        const token = req.cookies.get('token')?.value;
        if (!token) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }
        
        let payload: JwtPayload;
        try {
            payload = verifyToken(token);
        } catch (error) {
            console.log(error)
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
        }
        const user = await User.findById(payload.userId).select('-password');
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        return NextResponse.json({ user });
    } catch (error) {
        return NextResponse.json({ error: 'Server error', details: error }, { status: 500 });
    }
} 