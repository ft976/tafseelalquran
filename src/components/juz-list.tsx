
'use client';

import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';

const arabicNumerals: { [key: number]: string } = {
    1: '١', 2: '٢', 3: '٣', 4: '٤', 5: '٥', 6: '٦', 7: '٧', 8: '٨', 9: '٩', 10: '١٠',
    11: '١١', 12: '١٢', 13: '١٣', 14: '١٤', 15: '١٥', 16: '١٦', 17: '١٧', 18: '١٨', 19: '١٩', 20: '٢٠',
    21: '٢١', 22: '٢٢', 23: '٢٣', 24: '٢٤', 25: '٢٥', 26: '٢٦', 27: '٢٧', 28: '٢٨', 29: '٢٩', 30: '٣٠'
};

export function JuzList({ juz }: { juz: any[] }) {

    return (
        <ScrollArea className="h-[60vh] p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {juz.map((j) => (
                <Link
                    key={j.juzNumber}
                    href={`/juz/${j.juzNumber}`}
                    className="block p-4 rounded-lg text-center bg-muted/50 hover:bg-muted transition-all duration-300 hover:shadow-[0_0_15px_hsl(var(--primary)/0.25)]"
                >
                    <p className="font-arabic text-xl font-bold text-primary" dir="rtl">
                        الجزء {arabicNumerals[j.juzNumber]}
                    </p>
                    <p className="font-semibold">Juz {j.juzNumber}</p>
                </Link>
                ))}
            </div>
        </ScrollArea>
    );
}
