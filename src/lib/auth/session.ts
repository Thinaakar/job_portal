import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'jobportal_session';

export type SessionUser = {
  id: string;
  displayName: string;
  email: string;
  phone?: string;
  role: 'admin' | 'employer' | 'candidate';
  status?: string;
  skills?: string;
  companyName?: string;
};

export async function setSession(user: SessionUser) {
  const cookieStore = await cookies();
  const sessionData = Buffer.from(JSON.stringify(user)).toString('base64');
  cookieStore.set(SESSION_COOKIE_NAME, sessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });
}

export async function getSession(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(SESSION_COOKIE_NAME);
    if (!cookie?.value) return null;
    const decoded = Buffer.from(cookie.value, 'base64').toString('utf8');
    return JSON.parse(decoded) as SessionUser;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
