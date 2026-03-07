import Link from 'next/link';
import { Eye } from 'lucide-react';
import AuthButton from '@/components/auth/auth-button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Eye className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block text-lg">
            EyeSee AI
          </span>
        </Link>
        <nav className="flex flex-1 items-center space-x-4">
          <Link href="/" className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
            Home
          </Link>
          <Link href="/upload" className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
            Upload & Analyze
          </Link>
        </nav>
        <div className="flex items-center space-x-2">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
