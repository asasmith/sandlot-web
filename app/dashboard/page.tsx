import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { SignOutButton } from '../components/SignOutButton';

export default async function DashboardPage() {
  const client = await createClient();

  const {
    data: { user },
    error,
  } = await client.auth.getUser();

  if (error || !user) {
    redirect('/sign-in');
  }

  const { user_metadata: { first_name } } = user;

  return (
    <div>
      <h1>Welcome {first_name}</h1>
      <SignOutButton />
    </div>
  );
}
