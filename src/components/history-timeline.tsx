
'use client';

// This component is no longer used and is kept for historical purposes.
// The content has been moved and expanded into src/app/history/page.tsx.

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BookOpenCheck } from 'lucide-react';

const historyPeriods = [
  {
    title: 'Insaniyat ka Aaghaz: Hazrat Adam (AS)',
    period: 'N/A',
    points: [
      "Allah Ta'ala ne sabse pehle insaan, Hazrat Adam (Alaihis Salam) ko mitti se paida kiya aur unhein apni rooh phoonki.",
      "Unhein Jannat mein rakha gaya aur Iblees (Shaitan) ke dhoke ke siwa har cheez ki ijazat di gayi.",
      "Shaitan ke behkawe mein aane par, Adam (AS) aur Hawwa (AS) ne mana kiye hue darakht ka phal kha liya, jiski wajah se unhein zameen par utaar diya gaya.",
      "Zameen par unhone tauba ki, jo Allah ne qubool farmayi. Unse hi poori insani nasl chali. Adam (AS) duniya ke sabse pehle Nabi the jinhone Tawheed (Allah ke ek hone) ki taleem di.",
    ],
  },
  {
    title: 'Hazrat Nuh (AS) aur Toofan',
    period: 'N/A',
    points: [
      'Waqt ke saath, log Tawheed se bhatak kar but-parasti (idol worship) mein mubtala ho gaye.',
      "Allah ne Hazrat Nuh (Alaihis Salam) ko unki qaum ki taraf bheja. Unhone 950 saal tak apni qaum ko ek Allah ki ibadat ki dawat di.",
      'Chand logon ke siwa, poori qaum ne unka inkar kiya. Allah ke hukm par, Nuh (AS) ne ek kashti (ark) banayi.',
      'Jab azaab (toofan) aaya, toh Nuh (AS) aur unke saath imaan laane wale aur har janwar ka ek joda kashti mein sawaar hokar bach gaye, jabki poori kafir qaum gharaq ho gayi.',
    ],
  },
];

const FormattedPoint = ({ text }: { text: string }) => {
    const boldedText = text.replace(/<b>/g, '<strong>').replace(/<\/b>/g, '</strong>');
    return <li dangerouslySetInnerHTML={{ __html: boldedText }} />;
};

export function HistoryTimeline() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <BookOpenCheck className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl">
            Glimpses of Islamic History
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {historyPeriods.map((period, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex flex-col sm:flex-row sm:items-center text-left gap-x-4">
                  <span className="text-primary">{period.title}</span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {period.period}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                  {period.points.map((point, pIndex) => (
                    <FormattedPoint key={pIndex} text={point} />
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
