
'use client';

import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Home,
  BookCopy,
  MoonStar,
  BookHeart,
  HelpCircle,
  AlertTriangle,
  BookOpenCheck,
  Droplets,
  FlaskConical,
  BookMarked,
  Siren,
  Gem,
  BookText,
  CalendarDays,
  Heart,
  Calculator,
  BookCheck,
  User,
  Library,
} from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { ChevronRight } from "lucide-react";
import { Logo } from './ui/logo';

export function AppSidebar() {
  const { setOpenMobile } = useSidebar();

  const dailyPrayers = [
    { name: 'Fajr', path: 'fajr' },
    { name: 'Dhuhr', path: 'dhuhr' },
    { name: 'Asr', path: 'asr' },
    { name: 'Maghrib', path: 'maghrib' },
    { name: 'Isha', path: 'isha' },
  ];

  const specialPrayers = [
    { name: 'Jummah', path: 'jummah' },
    { name: 'Eid al-Fitr', path: 'eid-ul-fitr' },
    { name: 'Eid al-Adha', path: 'eid-ul-adha' },
    { name: 'Tahajjud', path: 'tahajjud' },
    { name: 'Janazah', path: 'janazah' },
    { name: 'Istikhara', path: 'istikhara' },
  ];

  const handleLinkClick = () => {
    setOpenMobile(false);
  };

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline" onClick={handleLinkClick}>
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-foreground group-data-[collapsible=icon]:hidden">Tafseel-al-Qur'an</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Home" onClick={handleLinkClick} className="text-base">
              <Link href="/">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarGroup>
            <SidebarGroupLabel className="text-base font-semibold">Namaz &amp; Purification</SidebarGroupLabel>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Taharah" onClick={handleLinkClick} className="text-base">
                <Link href="/taharah">
                  <Droplets />
                  <span>Purification (Taharah)</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <Collapsible asChild>
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton className="text-base" tooltip="Daily Prayers">
                    <BookHeart className="h-5 w-5" />
                    <span>Daily Prayers</span>
                    <ChevronRight className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent asChild>
                  <SidebarMenuSub>
                    {dailyPrayers.map((prayer) => (
                      <li key={prayer.path}>
                        <SidebarMenuSubButton href={`/namaz/${prayer.path}`} onClick={handleLinkClick}>
                          {prayer.name}
                        </SidebarMenuSubButton>
                      </li>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
            <Collapsible asChild>
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton className="text-base" tooltip="Special Prayers">
                    <MoonStar className="h-5 w-5" />
                    <span>Special Prayers</span>
                    <ChevronRight className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent asChild>
                  <SidebarMenuSub>
                    {specialPrayers.map((prayer) => (
                      <li key={prayer.path}>
                        <SidebarMenuSubButton href={`/namaz/${prayer.path}`} onClick={handleLinkClick}>
                          {prayer.name}
                        </SidebarMenuSubButton>
                      </li>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-base font-semibold">Quran &amp; History</SidebarGroupLabel>
            <SidebarMenuItem>
              <SidebarMenuButton asChild onClick={handleLinkClick} className="text-base" tooltip="All Surahs">
                <Link href="/surahs">
                  <BookCopy />
                  <span>All Surahs</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild onClick={handleLinkClick} className="text-base" tooltip="All Juz'">
                <Link href="/juzs">
                  <BookCopy />
                  <span>All Juz'</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="History" onClick={handleLinkClick} className="text-base">
                <Link href="/history">
                  <BookOpenCheck />
                  <span>History of Islam</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Prophets" onClick={handleLinkClick} className="text-base">
                <Link href="/prophets">
                  <BookOpenCheck />
                  <span>Stories of the Prophets</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarGroup>




          <SidebarGroup>
            <SidebarGroupLabel className="text-base font-semibold text-destructive">Key Topics</SidebarGroupLabel>
            <SidebarMenuItem>
              <SidebarMenuButton asChild onClick={handleLinkClick} className="text-base" tooltip="Critical Concepts">
                <Link href="/concepts">
                  <AlertTriangle />
                  <span>Critical Concepts</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild onClick={handleLinkClick} className="text-base" tooltip="Groups & Sins">
                <Link href="/islamic-groups">
                  <BookCheck />
                  <span>Groups &amp; Sins</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarMenuItem>
              <SidebarMenuButton asChild onClick={handleLinkClick} className="text-base" tooltip="Masnoon Duas">
                <Link href="/duas">
                  <BookMarked />
                  <span>Masnoon Duas</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="99 Names of Allah" onClick={handleLinkClick} className="text-base">
                <Link href="/names-of-allah">
                  <Gem />
                  <span>99 Names of Allah</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="99 Names of Prophet" onClick={handleLinkClick} className="text-base">
                <Link href="/names-of-prophet">
                  <Heart />
                  <span>Names of the Prophet</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarGroup>

          <SidebarSeparator />

          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Calendar" onClick={handleLinkClick} className="text-base">
              <Link href="/calendar">
                <CalendarDays />
                <span>Islamic Calendar</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Quiz" onClick={handleLinkClick} className="text-base">
              <Link href="/quiz">
                <FlaskConical />
                <span>Test Your Knowledge</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Zakat Calculator" onClick={handleLinkClick} className="text-base">
              <Link href="/zakat">
                <Calculator />
                <span>Zakat Calculator</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>


        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <SidebarSeparator />
        <div className="p-4 text-center text-xs text-muted-foreground">
          <p>
            <Link href="/about" className="hover:text-primary underline" onClick={handleLinkClick}>
              About & Disclaimer
            </Link>
          </p>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
