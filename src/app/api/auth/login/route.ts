import { NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { queryDocuments } from '@/lib/firestore/app-data';
import { setSession } from '@/lib/auth/session';

export async function POST(request: Request) {
  try {
    const db = getAdminFirestore();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Fetch user by email
    const users = await queryDocuments(db, 'users', [
      { field: 'email', op: '==', value: email },
    ]);

    if (users.length === 0) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const user = users[0];

    // Validate password
    if (user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Establish session cookie
    await setSession({
      id: user.id,
      displayName: user.displayName,
      email: user.email,
      phone: user.phone || '',
      role: user.role,
      companyName: user.companyName || '',
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        displayName: user.displayName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'An error occurred during sign in' },
      { status: 500 }
    );
  }
}
