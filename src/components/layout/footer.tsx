import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t py-8 bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {currentYear} EyeSee AI. All rights reserved.
        </p>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4" />
          <span>Your privacy is important to us. Images are processed securely.</span>
        </div>
      </div>
    </footer>
  );
}
