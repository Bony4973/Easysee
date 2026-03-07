
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import ProfileView from '@/components/profile/profile-view';
import { Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        router.push('/login');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // This will be shown briefly before the redirect happens.
    return null;
  }

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 md:px-6">
       <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">Your Profile</h1>
        <p className="mt-3 text-lg text-foreground/80">
          Manage your account settings.
        </p>
      </header>
      <ProfileView user={user} />
    </div>
  );
}
