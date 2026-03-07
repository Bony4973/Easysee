'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import UploadForm from '@/components/upload/upload-form';
import UploadGuidelines from '@/components/upload/upload-guidelines';
import { Loader2 } from 'lucide-react';

export default function UploadPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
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

  if (!isAuthenticated) {
    // This will be shown briefly before the redirect happens, or if the redirect fails.
    return null;
  }

  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">Analyze Your Eye Health</h1>
        <p className="mt-3 text-lg text-foreground/80">
          Follow the guidelines to upload a clear image of your eye for our AI analysis.
        </p>
      </header>
      
      <div className="space-y-12">
        <UploadGuidelines />
        <UploadForm />
      </div>

      <div className="mt-12 p-6 rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
        <h3 className="font-semibold font-headline text-lg mb-2">Important Note:</h3>
        <p className="text-sm">
          This tool is for informational purposes only and does not replace a professional medical diagnosis. 
          Always consult with a qualified healthcare provider for any eye-related concerns.
        </p>
      </div>
    </div>
  );
}
