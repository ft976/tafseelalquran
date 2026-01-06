import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { concepts } from '@/lib/critical-concepts-data';
import { Separator } from '@/components/ui/separator';
import React from 'react';
import { BackButton } from '@/components/back-button';

const FormattedContent = ({ text }: { text: string }) => {
    // Split by newline characters to create paragraphs and list items
    const lines = text.split('\n').filter(p => p.trim() !== '');

    const renderLine = (line: string, index: number) => {
        // Check for bolded sub-headings like **Topic:**
        const boldMatch = line.match(/^\*\*(.*?):\*\* /);
        if (boldMatch) {
            const heading = boldMatch[1];
            const restOfLine = line.substring(boldMatch[0].length);
            return (
                <div key={index} className="mt-4">
                    <h4 className="font-semibold text-primary/90">{heading}</h4>
                    <p className="text-muted-foreground my-1" dangerouslySetInnerHTML={{ __html: restOfLine }} />
                </div>
            )
        }

        // Check for numbered list items like "1. ..."
        const numberedMatch = line.match(/^(\d+)\.\s+\*\*(.*?):\*\* /);
        if (numberedMatch) {
            const number = numberedMatch[1];
            const heading = numberedMatch[2];
            const restOfLine = line.substring(numberedMatch[0].length);
            return (
                <div key={index} className="flex items-start gap-3 mt-2">
                    <span className="font-bold text-primary">{number}.</span>
                    <div>
                        <strong className="font-semibold text-foreground/90">{heading}:</strong>
                        <span className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: ' ' + restOfLine }} />
                    </div>
                </div>
            )
        }

        // Default paragraph
        return <p key={index} className="text-muted-foreground my-2 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: line }} />;
    };

    return (
        <div className="space-y-2">
            {lines.map(renderLine)}
        </div>
    );
};

export default async function ConceptPage({
    params,
}: {
    params: Promise<{ conceptSlug: string }>;
}) {
    const { conceptSlug } = await params;
    const concept = concepts.find(c => c.slug === conceptSlug);

    if (!concept) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary">
                        {concept.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                        {concept.description}
                    </CardDescription>
                </CardHeader>
            </Card>

            <Card>
                <CardContent className="space-y-6 pt-6">
                    {concept.points.map((point, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-2xl font-headline text-primary/90">{point.title}</h3>
                            <FormattedContent text={point.content} />
                            {index < concept.points.length - 1 && <Separator className="mt-6" />}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
