import { NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { listDocuments } from '@/lib/firestore/app-data';
import { createDocument } from '@/lib/firestore/app-writes';

// GET  /api/interviews  — list all interviews
export async function GET() {
  try {
    const db = getAdminFirestore();
    const interviews = await listDocuments(db, 'interviews', 'date', 'asc');
    return NextResponse.json({ interviews });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch interviews' },
      { status: 500 }
    );
  }
}

// POST  /api/interviews  — create new interview
export async function POST(request: Request) {
  try {
    const db = getAdminFirestore();
    const body = await request.json();

    const { candidateName, jobTitle, date, timeSlot, type, videoLink, appId } = body;

    if (!candidateName || !jobTitle || !date || !timeSlot || !type) {
      return NextResponse.json(
        { error: 'candidateName, jobTitle, date, timeSlot, and type are required' },
        { status: 400 }
      );
    }

    const interviewId = await createDocument(db, 'interviews', {
      appId: appId || '',
      candidateName,
      jobTitle,
      date,
      timeSlot,
      status: 'Confirmed',
      type,
      videoLink: videoLink || '',
    });

    return NextResponse.json({ success: true, id: interviewId }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create interview' },
      { status: 500 }
    );
  }
}
