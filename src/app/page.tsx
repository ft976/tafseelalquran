

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { QuranBrowser } from '@/components/quran-browser';
import { Button } from '@/components/ui/button';
import { Gem, ChevronRight, Library } from 'lucide-react';
import Link from 'next/link';
import { VerseOfTheDay } from '@/components/verse-of-the-day';

const featuredNames = [
    { name: "Ar-Rahman", meaning: "The Beneficent" },
    { name: "Ar-Rahim", meaning: "The Merciful" },
    { name: "Al-Malik", meaning: "The King" },
    { name: "Al-Quddus", meaning: "The Most Holy" },
    { name: "As-Salam", meaning: "The Source of Peace" },
    { name: "Al-Aziz", meaning: "The Almighty" },
];


export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center text-center space-y-12 w-full">

            <div className="w-full max-w-6xl">
                <VerseOfTheDay />
            </div>

            <Card className="w-full max-w-6xl shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                        <Gem className="h-10 w-10 text-primary animate-pulse-slow" />
                        The 99 Names of Allah
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Reflect upon the Asma-ul-Husna (The Most Beautiful Names).
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-wrap justify-center gap-4">
                        {featuredNames.map(name => (
                            <div key={name.name} className="flex-1 min-w-[180px] p-4 border rounded-xl text-center bg-muted/30 backdrop-blur-sm hover:border-primary/50 transition-colors group">
                                <p className="font-bold text-xl text-primary/90 group-hover:scale-110 transition-transform">{name.name}</p>
                                <p className="text-sm text-muted-foreground">{name.meaning}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center pt-2">
                        <Button asChild size="lg" className="px-8 shadow-md hover:shadow-primary/20">
                            <Link href="/names-of-allah">
                                Explore All 99 Names
                                <ChevronRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="w-full max-w-6xl">
                <QuranBrowser />
            </div>
        </div>
    );
}
