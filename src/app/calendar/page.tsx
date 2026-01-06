
'use client';

import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { Calendar as CalendarIcon, CalendarDays, Star, Moon } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const islamicMonths = [
    "Muharram", "Safar", "Rabi' al-awwal", "Rabi' al-thani",
    "Jumada al-ula", "Jumada al-akhira", "Rajab", "Sha'ban",
    "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"
];

const significantDates = [
    { event: "Islamic New Year", month: "Muharram", day: 1, description: "The start of the new Hijri year, commemorating the Hijrah (migration) of the Prophet (ﷺ) from Mecca to Medina." },
    { event: "Day of Ashura", month: "Muharram", day: 10, description: "A day of fasting, commemorating the day Allah saved Prophet Musa (Moses) and the Children of Israel from Pharaoh." },
    { event: "Mawlid al-Nabi", month: "Rabi' al-awwal", day: 12, description: "The birth of the Prophet Muhammad (ﷺ). Its celebration is a matter of scholarly difference." },
    { event: "Isra and Mi'raj", month: "Rajab", day: 27, description: "Commemorates the Prophet's (ﷺ) miraculous Night Journey to Jerusalem and his Ascension to the heavens." },
    { event: "Mid-Sha'ban", month: "Sha'ban", day: 15, description: "Known as 'Laylat al-Bara'at' (the Night of Forgiveness), a night of worship and seeking forgiveness." },
    { event: "Start of Ramadan", month: "Ramadan", day: 1, description: "The beginning of the month of obligatory fasting, prayer, and reflection." },
    { event: "Laylat al-Qadr", month: "Ramadan", day: 27, description: "The 'Night of Power,' one of the last ten odd nights of Ramadan, when the Quran was first revealed. It is better than a thousand months. The exact date is not known, but it is often sought on the 27th." },
    { event: "Eid al-Fitr", month: "Shawwal", day: 1, description: "The 'Festival of Breaking the Fast,' celebrating the completion of Ramadan." },
    { event: "Day of Arafah", month: "Dhu al-Hijjah", day: 9, description: "The most important day of Hajj, when pilgrims gather on the plain of Arafat to supplicate." },
    { event: "Eid al-Adha", month: "Dhu al-Hijjah", day: 10, description: "The 'Festival of Sacrifice,' commemorating Prophet Ibrahim's willingness to sacrifice his son. It is celebrated for four days." },
];

function convertToIslamicDate(date: Date): { islamicDate: string, month: string, day: number } {
    try {
        const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        const islamicDate = formatter.format(date);

        const monthFormatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'long' });
        const month = monthFormatter.format(date).replace('Rabiʻ I', "Rabi' al-awwal").replace('Rabiʻ II', "Rabi' al-thani");

        const dayFormatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric' });
        const day = parseInt(dayFormatter.format(date));

        return { islamicDate, month, day };
    } catch (error) {
        console.error("Could not format Islamic date:", error);
        return { islamicDate: "Islamic date not available on this browser.", month: '', day: 0 };
    }
}

export default function CalendarPage() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [convertedDate, setConvertedDate] = useState<string>('');
    const [specialEvent, setSpecialEvent] = useState<typeof significantDates[0] | null>(null);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);

    useEffect(() => {
        if (selectedDate) {
            const { islamicDate, month, day } = convertToIslamicDate(selectedDate);
            setConvertedDate(islamicDate);

            const event = significantDates.find(d => d.month === month && d.day === day);
            setSpecialEvent(event || null);
        }
    }, [selectedDate]);

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                        <CalendarDays className="h-10 w-10" />
                        Islamic Calendar
                    </CardTitle>
                    <CardDescription className="text-lg">
                        The Hijri calendar is a lunar calendar consisting of 12 months in a year of 354 or 355 days.
                    </CardDescription>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Gregorian to Hijri Converter</CardTitle>
                    <CardDescription>Select a date to see its corresponding Islamic date and check for significant events.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                    "w-[280px] justify-start text-left font-normal",
                                    !selectedDate && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(date) => {
                                    setSelectedDate(date);
                                    setIsCalendarOpen(false);
                                }}
                                initialFocus
                                captionLayout="dropdown"
                                fromYear={1900}
                                toYear={new Date().getFullYear() + 5}
                            />
                        </PopoverContent>
                    </Popover>

                    {convertedDate && (
                        <div className="pt-4">
                            <h3 className="font-semibold text-muted-foreground">Corresponding Islamic Date:</h3>
                            <p className="text-2xl font-bold text-primary">{convertedDate}</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {specialEvent && (
                <Card className="border-primary/50 shadow-primary/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-primary">
                            <Star />
                            Significant Event on this Day
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <h3 className="text-xl font-semibold">{specialEvent.event}</h3>
                        <p className="text-muted-foreground mt-1">{specialEvent.description}</p>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Star className="text-primary" />
                        Significant Islamic Dates
                    </CardTitle>
                    <CardDescription>
                        Key events and festivals in the Hijri year.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {significantDates.map((item, index) => (
                        <div key={index}>
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                                <h3 className="text-xl font-semibold font-headline text-primary/90">{item.event}</h3>
                                <Badge variant="outline" className="w-fit">
                                    <Moon className="mr-2 h-4 w-4" />
                                    {item.day} {item.month}
                                </Badge>
                            </div>
                            <p className="text-muted-foreground mt-2">{item.description}</p>
                            {index < significantDates.length - 1 && <Separator className="mt-4" />}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
