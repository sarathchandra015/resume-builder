
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileText, DraftingCompass, Menu } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { useState } from 'react';

export function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 no-print">
      <div className="container flex h-20 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <DraftingCompass className="h-7 w-7 text-accent" />
          <span className="font-bold text-xl text-foreground">Resumake</span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center gap-6 text-sm font-medium">
          <Link href="/templates" className="text-muted-foreground hover:text-foreground transition-colors">Templates</Link>
          <Link href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link href="/#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2 md:w-auto">
          <ThemeToggle />
          <div className="hidden md:flex items-center space-x-2">
             <Button asChild variant="ghost">
                <Link href="/login">
                  Log In
                </Link>
              </Button>
              <Button asChild className="bg-accent hover:bg-accent/90 text-primary-foreground">
                <Link href="/create">
                  Try for free
                </Link>
              </Button>
          </div>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6 pt-10">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                        <DraftingCompass className="h-7 w-7 text-accent" />
                        <span className="font-bold text-xl text-foreground">Resumake</span>
                    </Link>
                    <nav className="grid gap-4">
                        <Link href="/templates" className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMobileMenuOpen(false)}>Templates</Link>
                        <Link href="/#features" className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMobileMenuOpen(false)}>Features</Link>
                        <Link href="/#faq" className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
                    </nav>
                    <div className="flex flex-col gap-4">
                       <Button asChild variant="ghost">
                          <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                            Log In
                          </Link>
                        </Button>
                        <Button asChild className="bg-accent hover:bg-accent/90 text-primary-foreground">
                          <Link href="/create" onClick={() => setMobileMenuOpen(false)}>
                            Try for free
                          </Link>
                        </Button>
                    </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
