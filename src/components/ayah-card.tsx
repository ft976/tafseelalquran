
'use client';

import type { Ayah, TextToSpeechLanguage, VoiceOption } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from './ui/separator';
import { Button } from './ui/button';
import { Sparkles, Volume2 } from 'lucide-react';
import { TranslationAudioPlayer } from './translation-audio-player';

type AyahCardProps = {
  ayah: Ayah;
  language: TextToSpeechLanguage;
  voice: VoiceOption;
};

export function AyahCard({ ayah, language, voice }: AyahCardProps) {
  
  // Combine Arabic and explanation for a complete audio experience.
  const fullExplanationAudioText = `${ayah.arabicText}. ${ayah.explanation}`;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">
          {ayah.surahNumber}:{ayah.ayahNumber}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p dir="rtl" className="text-right font-arabic text-3xl leading-relaxed text-primary">
          {ayah.arabicText}
        </p>

        <Separator />
        
        {ayah.explanation && (
          <>
            <Card className="mt-4 bg-muted/30 border-primary/30 shadow-inner">
                <CardHeader className="flex-row items-center gap-2 space-y-0 pb-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <CardTitle className='text-base font-semibold'>Hinglish Explanation</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  <p className="whitespace-pre-wrap font-sans text-muted-foreground">
                      {ayah.explanation}
                  </p>
                   <TranslationAudioPlayer 
                        text={fullExplanationAudioText} 
                        language={'hinglish'} 
                        voice={'Hadar'} 
                        id={`${ayah.surahNumber}-${ayah.ayahNumber}-full-explanation`}
                    >
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </CardContent>
            </Card>
            <Separator />
          </>
        )}

        <div className="space-y-2">
            <p className="leading-relaxed text-foreground/80" dir={language === 'urdu' ? 'rtl' : 'ltr'}>
                {ayah.translation}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
