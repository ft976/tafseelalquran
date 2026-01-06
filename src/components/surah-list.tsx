
'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronRight, Search } from 'lucide-react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import type { SurahInfo } from '@/lib/types';

export function SurahList({ surahs }: { surahs: SurahInfo[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSurahs = useMemo(() => surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.englishNameTranslation
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  ), [searchTerm, surahs]);

  return (
    <div>
        <div className="p-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search Surah by name or meaning..."
                    className="bg-muted/50 pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
        <ScrollArea className="h-[60vh]">
            <div className="space-y-1 p-2">
                {filteredSurahs.map((surah, index) => (
                <React.Fragment key={surah.number}>
                    <Link
                    href={`/surah/${surah.number}`}
                    className="group block p-4 rounded-lg hover:bg-muted transition-colors"
                    >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                            {surah.number}
                        </span>
                        <div className="text-left">
                            <p className="font-semibold">{surah.englishName}</p>
                            <p className="text-sm text-muted-foreground">
                            {surah.englishNameTranslation}
                            </p>
                        </div>
                        </div>
                        <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="font-arabic text-lg text-primary">
                            {surah.name}
                            </p>
                            <Badge
                            variant="outline"
                            className="border-primary/30 text-xs"
                            >
                            {surah.revelationType}
                            </Badge>
                        </div>
                        <ChevronRight className="h-6 w-6 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                        </div>
                    </div>
                    </Link>
                    {index < filteredSurahs.length - 1 && <Separator />}
                </React.Fragment>
                ))}
            </div>
        </ScrollArea>
    </div>
  );
}
