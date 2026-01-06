'use client';

import React, { useState, useMemo } from 'react';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import type { NameOfProphet } from '@/lib/names-of-prophet-data';

export function NamesList({ names }: { names: NameOfProphet[] }) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredNames = useMemo(() => names.filter(name =>
        name.transliteration.toLowerCase().includes(searchTerm.toLowerCase()) ||
        name.meaning.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm, names]);

    return (
        <>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search by name or meaning..."
                    className="bg-card/80 pl-10 h-12 text-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNames.map((name, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <div className='flex items-center justify-between'>
                                <CardTitle className="font-headline text-2xl text-primary">{name.transliteration}</CardTitle>
                                <p className="font-arabic text-3xl text-primary/80">{name.name}</p>
                            </div>
                            <CardDescription className="font-semibold text-base">{name.meaning}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{name.explanation}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             {filteredNames.length === 0 && (
                <Card className="text-center col-span-1 md:col-span-2 lg:col-span-3 py-12">
                    <CardContent>
                        <p className="text-muted-foreground">No names found matching your search.</p>
                    </CardContent>
                </Card>
            )}
        </>
    );
}
