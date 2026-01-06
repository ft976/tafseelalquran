
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { Gem } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { namesOfAllah } from '@/lib/names-of-allah-data';
import { NamesList } from './names-list';

export default function NamesOfAllahPage() {
    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                        <Gem className="h-10 w-10" />
                        The 99 Names of Allah
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Exploring the Asma-ul-Husna (The Most Beautiful Names).
                    </CardDescription>
                </CardHeader>
            </Card>
            
            <NamesList names={namesOfAllah} />

        </div>
    );
}
