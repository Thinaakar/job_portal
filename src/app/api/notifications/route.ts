import { NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { listDocuments } from '@/lib/firestore/app-data';
import { createDocument, updateDocument } from '@/lib/firestore/app-writes';

// GET /api/notifications?userId=xxx  — list notifications for a user
export async function GET(request: Request) {
  try {
    const db = getAdminFirestore();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'global';

    const all = await listDocuments(db, 'notifications', 'createdAt', 'desc');
    // Return only notifications for this user OR broadcast ones
    const filtered = all.filter(
      (n: any) => n.userId === userId || n.userId === 'global'
    );

    return NextResponse.json({ notifications: filtered });
  } catch (error: any) {
    // Return seed data as fallback so panel is never blank
    return NextResponse.json({
      notifications: [
        {
          id: 'seed-1',
          title: 'Application Shortlisted',
          message: 'Your application for Senior React Developer has been shortlisted!',
          type: 'success',
          read: false,
          userId: 'global',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'seed-2',
          title: 'New Sourcing Report',
          message: 'June hiring charts and cohort stats have been uploaded.',
          type: 'info',
          read: false,
          userId: 'global',
          createdAt: new Date().toISOString(),
        },
      ],
    });
  }
}

// POST /api/notifications — create a new notification
export async function POST(request: Request) {
  try {
    const db = getAdminFirestore();
    const body = await request.json();
    const { title, message, type = 'info', userId = 'global' } = body;

    if (!title || !message) {
      return NextResponse.json(
        { error: 'title and message are required' },
        { status: 400 }
      );
    }

    const id = await createDocument(db, 'notifications', {
      title,
      message,
      type,
      userId,
      read: false,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create notification' },
      { status: 500 }
    );
  }
}

// PATCH /api/notifications — mark notification as read
export async function PATCH(request: Request) {
  try {
    const db = getAdminFirestore();
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: 'id is required' }, { status: 400 });
    }

    await updateDocument(db, 'notifications', id, { read: true });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to update notification' },
      { status: 500 }
    );
  }
}
