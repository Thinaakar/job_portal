import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import DashboardClient from './DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage(props: {
  searchParams: Promise<{ role?: string }>;
}) {
  const searchParams = await props.searchParams;
  const sessionUser = await getSession();

  // If no session exists, see if we have a request for a quick demo role
  if (!sessionUser) {
    const demoRole = searchParams.role;
    if (demoRole === 'admin') {
      return (
        <DashboardClient
          user={{
            id: 'admin-1',
            displayName: 'Admin Manager',
            email: 'admin@jobportal.local',
            role: 'admin',
          }}
        />
      );
    } else if (demoRole === 'employer') {
      return (
        <DashboardClient
          user={{
            id: 'employer-1',
            displayName: 'TechCorp Recruitment',
            email: 'recruiter@techcorp.local',
            role: 'employer',
            companyName: 'TechCorp Solutions',
          }}
        />
      );
    } else if (demoRole === 'candidate') {
      return (
        <DashboardClient
          user={{
            id: 'candidate-1',
            displayName: 'John Doe',
            email: 'candidate@jobportal.local',
            role: 'candidate',
            skills: 'React, Next.js, TypeScript, TailwindCSS',
          }}
        />
      );
    }

    // Default redirect to landing page if no auth session
    redirect('/');
  }

  return <DashboardClient user={sessionUser} />;
}
