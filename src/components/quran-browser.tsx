
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SurahList } from './surah-list';
import { JuzList } from './juz-list';
import { BookCopy } from 'lucide-react';
import { surahs as localSurahs } from '@/lib/surah-data';
import { juz } from '@/lib/juz-data';

export function QuranBrowser() {
  const surahs = localSurahs;

  return (
    <Card className="shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
          <BookCopy className="h-10 w-10" />
          Journey Through The Divine Word
        </CardTitle>
        <CardDescription className="text-lg">
          Explore its 114 chapters (Surahs) or pace your reading with its 30 sections (Juz').
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="surah" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="surah">By Surah</TabsTrigger>
            <TabsTrigger value="juz">By Juz'</TabsTrigger>
          </TabsList>
          <TabsContent value="surah" className="mt-4">
            <SurahList surahs={surahs} />
          </TabsContent>
          <TabsContent value="juz" className="mt-4">
            <JuzList juz={juz} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
