import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { duas } from '@/lib/dua-data';
import { DuaClientContent } from './dua-client-content';
import { BackButton } from '@/components/back-button';

export default async function DuaPage({
    params,
}: {
    params: Promise<{ duaSlug: string }>;
}) {
    const { duaSlug } = await params;
    const dua = duas.find(d => d.slug === duaSlug);

    if (!dua) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary">
                        {dua.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                        {dua.description}
                    </CardDescription>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Dua & Explanation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-xl font-headline">Arabic</h3>
                        <p className="font-arabic text-3xl text-right my-2" dir="rtl">{dua.arabic}</p>
                        <Separator className="my-4" />

                        <h3 className="font-semibold text-xl font-headline">Transliteration</h3>
                        <p className="text-muted-foreground italic my-2">{dua.transliteration}</p>
                        <Separator className="my-4" />

                        <DuaClientContent dua={dua} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
