'use client';

import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  // Always render the full application layout as login is removed.
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="relative z-0 min-w-0 bg-background/50">
        <div className="flex flex-col min-h-dvh">
          <Header />
          <main className="flex-grow w-full px-4 md:px-8 lg:px-12 py-6 md:py-10">
            {children}
          </main>
          <Footer />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
