import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import User from '@/lib/user.model';
import { signToken } from '@/lib/jwt';

export async function POST(req: NextRequest) {
    await dbConnect();
    try {
        const { name, email, password, role } = await req.json();
        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 409 });
        }
        const user = new User({ name, email, password, role });
        await user.save();
        
        // Create and set authentication token
        const token = signToken({ userId: String(user._id), email: user.email, role: user.role });
        const response = NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });
        
        return response;
    } catch (error) {
        return NextResponse.json({ error: 'Server error', details: error }, { status: 500 });
    }
} 