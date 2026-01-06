
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';
import { BookmarkX } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BookmarksPage() {
    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <BookmarkX className="h-12 w-12 mx-auto text-destructive" />
                    <CardTitle className="text-4xl font-bold font-headline text-primary">
                        Bookmarks Disabled
                    </CardTitle>
                    <CardDescription className="text-lg">
                        The bookmarking feature has been removed as it required user accounts.
                    </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                    <Button asChild>
                        <Link href="/">
                            Return to Homepage
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
