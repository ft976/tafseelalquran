
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Heart } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { namesOfProphet } from '@/lib/names-of-prophet-data';
import { NamesList } from './names-list';

export default function NamesOfProphetPage() {

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                        <Heart className="h-10 w-10" />
                        The Blessed Names of the Prophet ﷺ
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Exploring the beautiful names and titles of Prophet Muhammad (peace be upon him).
                    </CardDescription>
                </CardHeader>
            </Card>

            <NamesList names={namesOfProphet} />

        </div>
    );
}
