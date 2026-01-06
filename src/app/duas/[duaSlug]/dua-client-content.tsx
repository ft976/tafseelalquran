'use client';

import { Separator } from '@/components/ui/separator';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import type { VoiceOption } from '@/lib/types';
import type { Dua } from '@/lib/dua-data';

const voiceForLanguage: Record<string, VoiceOption> = {
    english: 'Algenib',
    hinglish: 'Rigel',
};

export function DuaClientContent({ dua }: { dua: Dua }) {
    return (
        <>
            <h3 className="font-semibold text-xl font-headline">Translation</h3>
            <p className="text-muted-foreground my-2">{dua.translation}</p>
            <TranslationAudioPlayer text={dua.translation} language={'english'} voice={voiceForLanguage.english} id={`${dua.slug}-translation`}>
                <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Translation</Button>
            </TranslationAudioPlayer>
            <Separator className="my-4" />
            
            <h3 className="font-semibold text-xl font-headline">Hinglish Explanation</h3>
            <p className="text-muted-foreground my-2">{dua.explanation}</p>
                <TranslationAudioPlayer text={dua.explanation} language={'hinglish'} voice={voiceForLanguage.hinglish} id={`${dua.slug}-explanation`}>
                <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
            </TranslationAudioPlayer>
        </>
    );
}
