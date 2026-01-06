'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto flex items-center justify-center py-12">
      <Card className="w-full max-w-lg text-center">
        <CardHeader className="items-center">
          <AlertTriangle className="w-12 h-12 text-destructive mb-2" />
          <CardTitle className="text-2xl font-headline">Something went wrong!</CardTitle>
          <CardDescription>An unexpected error occurred while processing your request.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={() => reset()} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Try again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
