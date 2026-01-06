import { JuzList } from "@/components/juz-list";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { BookCopy } from "lucide-react";
import { juz } from "@/lib/juz-data";

export default function JuzsPage() {
    return (
        <div className="space-y-8">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                    <BookCopy className="h-10 w-10" />
                    All Juz'
                </CardTitle>
                <CardDescription className="text-lg">
                    Browse the 30 sections of the Holy Quran for paced reading.
                </CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardContent className="p-0">
                    <JuzList juz={juz} />
                </CardContent>
            </Card>
        </div>
    )
}
