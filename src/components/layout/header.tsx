'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ScrollText } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/narads', label: 'Meet the Narads' },
  { href: '/submit-story', label: 'Submit a Story' },
  { href: '/ground-truth', label: 'Ground Truth' },
  { href: '/starter-kit', label: 'Starter Kit' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <ScrollText className="h-6 w-6 text-primary" />
          <span className="font-heading font-bold text-lg text-secondary">Narad Network</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'transition-colors hover:text-primary',
                pathname === href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <SheetHeader className='sr-only'>
                    <SheetTitle>Mobile Menu</SheetTitle>
                </SheetHeader>
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="mr-6 flex items-center gap-2" onClick={() => setOpen(false)}>
                  <ScrollText className="h-6 w-6 text-primary" />
                   <span className="font-heading font-bold text-lg text-secondary">Narad Network</span>
                </Link>
                <nav className="grid gap-4">
                  {navLinks.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'text-lg font-medium transition-colors hover:text-primary',
                         pathname === href ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
