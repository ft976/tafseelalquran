
'use client';
import Link from 'next/link';
import { SidebarTrigger } from './ui/sidebar';
import { Logo } from './ui/logo';

export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline">
              <Logo className="h-8 w-8 text-primary" />
              <span className='text-foreground'>Tafseel-al-Qur'an</span>
            </Link>
          </div>
          <div className="flex items-center">
            <div className="relative border-2 border-yellow-500 rounded-lg px-3 py-2 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <span className="text-xl font-bold font-headline drop-shadow-lg">03</span>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-transparent via-yellow-200/20 to-transparent animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
