
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent
  } from '@/components/ui/card';
import { Calculator } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { ZakatCalculator } from '@/components/zakat-calculator';

export default function ZakatPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
            <Calculator className="h-10 w-10" />
            Zakat Calculator
          </CardTitle>
          <CardDescription className="text-lg">
            Calculate the Zakat due on your wealth.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <ZakatCalculator />
      
    </div>
  );
}
