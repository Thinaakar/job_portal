import { NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { queryDocuments } from '@/lib/firestore/app-data';
import { createDocument } from '@/lib/firestore/app-writes';
import { setSession } from '@/lib/auth/session';

export async function POST(request: Request) {
  try {
    const db = getAdminFirestore();
    const body = await request.json();

    const {
      email,
      name,
      phone,
      password,
      role,
      companyName,
      companyWebsite,
      designation,
      _checkOnly,
    } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Check if email already exists
    const existingUsers = await queryDocuments(db, 'users', [
      { field: 'email', op: '==', value: email },
    ]);

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'Email address already registered' },
        { status: 409 }
      );
    }

    // If only verifying email availability
    if (_checkOnly) {
      return NextResponse.json({ available: true });
    }

    if (!name || !password || !role) {
      return NextResponse.json(
        { error: 'Missing required registration details' },
        { status: 400 }
      );
    }

    // Register user
    const userId = await createDocument(db, 'users', {
      displayName: name,
      email,
      phone: phone || '',
      role,
      password, // Simple database storage for sandbox environments
      companyName: companyName || '',
      companyWebsite: companyWebsite || '',
      designation: designation || '',
    });

    // Establish session cookie
    await setSession({
      id: userId,
      displayName: name,
      email,
      phone: phone || '',
      role,
      companyName: companyName || '',
    });

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        displayName: name,
        email,
        role,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'An error occurred during registration' },
      { status: 500 }
    );
  }
}
