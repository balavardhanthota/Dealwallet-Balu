'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthPage } from '../../views/AuthPage';

export default function Page() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      setUserEmail(localStorage.getItem('dw-user-email'));
    } catch {
      // ignore
    }
  }, []);

  return (
    <AuthPage
      mode="account"
      userEmail={userEmail}
      onAuthSuccess={(email) => setUserEmail(email)}
      onSignOut={() => {
        localStorage.removeItem('dw-user-email');
        setUserEmail(null);
        router.push('/');
      }}
      onNavigate={(p) => router.push(p)}
    />
  );
}
