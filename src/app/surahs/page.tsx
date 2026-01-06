
'use client';

import { SurahList } from "@/components/surah-list";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { BookCopy } from "lucide-react";
import { surahs } from '@/lib/surah-data';

export default function SurahsPage() {
    return (
        <div className="space-y-8">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                        <BookCopy className="h-10 w-10" />
                        All Surahs
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Browse and explore all 114 chapters of the Holy Quran.
                    </CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardContent className="p-0">
                    <SurahList surahs={surahs} />
                </CardContent>
            </Card>
        </div>
    )
}
