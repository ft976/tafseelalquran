
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';
import { UserX } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="items-center text-center">
                    <UserX className="w-24 h-24 mb-4 text-destructive" />
                    <CardTitle className="text-3xl font-bold font-headline">User Profiles Disabled</CardTitle>
                    <CardDescription>User accounts and profiles are no longer part of this application.</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Button asChild>
                        <Link href="/">Return to Homepage</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
