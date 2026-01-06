
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { duas } from '@/lib/dua-data';
import { ChevronRight, BookMarked } from 'lucide-react';

export default function DuasPage() {
  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
            <BookMarked className="h-10 w-10" />
            Masnoon Duas
          </CardTitle>
          <CardDescription className="text-lg">
            Prophetic supplications for daily life.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {duas.map((dua) => (
          <Link key={dua.slug} href={`/duas/${dua.slug}`} className="block hover:scale-[1.02] transition-transform duration-200">
            <Card className="h-full hover:border-primary transition-colors duration-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl">
                    {dua.title}
                  </CardTitle>
                  <CardDescription>{dua.description}</CardDescription>
                </div>
                <ChevronRight className="h-6 w-6 text-muted-foreground" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
