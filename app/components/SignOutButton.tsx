'use client';

import { useTransition } from 'react';
import { signOut } from '@/app/actions/auth';

export function SignOutButton() {
  const [isPending, startTransition] = useTransition();
  const handleSignOut = () => {
    startTransition(async () => {
      await signOut();
    });
  };

  return (
    <button onClick={handleSignOut} disabled={isPending} type="button">
      Sign Out
    </button>
  );
}
