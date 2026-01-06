import { PurityGuide } from '@/components/purity-guide';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Droplets } from 'lucide-react';
import { BackButton } from '@/components/back-button';

export default function TaharahPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
            <Droplets className="h-10 w-10" />
            Purification (Taharah)
          </CardTitle>
          <CardDescription className="text-lg">
            A guide to Wudu and Ghusl.
          </CardDescription>
        </CardHeader>
      </Card>
      <PurityGuide />
    </div>
  );
}
