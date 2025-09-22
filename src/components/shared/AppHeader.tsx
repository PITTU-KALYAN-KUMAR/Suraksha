
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useUIText } from "@/lib/language-context";
import {
  ShieldCheck,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const uiText = useUIText();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
    const checkUser = async () => {
      if (typeof window !== 'undefined') {
        const email = localStorage.getItem('userEmail');
        setUserEmail(email);
      }
      setIsLoading(false);
    }
    checkUser();
  }, [pathname]);
  
  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('userEmail');
    }
    router.push('/');
  }

  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 md:px-6 shadow-sm">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-lg font-semibold md:text-base"
          prefetch={false}
        >
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-headline text-primary">
            {uiText.appTitle}
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            disabled
            className="bg-muted animate-pulse"
          >
            Loading...
          </Button>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 md:px-6 shadow-sm">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-lg font-semibold md:text-base"
        prefetch={false}
      >
        <ShieldCheck className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold font-headline text-primary">
          {uiText.appTitle}
        </span>
      </Link>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          <span>{uiText.logout}</span>
        </Button>
      </div>
    </header>
  );
}
