
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { concepts } from '@/lib/critical-concepts-data';
import { AlertTriangle, ChevronRight } from 'lucide-react';
import { BackButton } from '@/components/back-button';

export default function ConceptsPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Critical Islamic Concepts
          </CardTitle>
          <CardDescription className="text-lg">
            Understanding key topics to correct common misconceptions.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concepts.map((concept) => (
          <Link key={concept.slug} href={`/concepts/${concept.slug}`} className="block hover:scale-[1.02] transition-transform duration-200">
            <Card className="h-full hover:border-primary transition-colors duration-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 text-primary/80" />
                    {concept.title}
                  </CardTitle>
                  <CardDescription>{concept.description}</CardDescription>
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
