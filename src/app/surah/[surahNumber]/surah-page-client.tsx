
'use client';

import { Suspense, useState, useEffect } from 'react';
import { AyahCard } from '@/components/ayah-card';
import { AyahListSkeleton } from './loading';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getSurahExplanation } from '@/lib/surah-explanations';
import type { Ayah, VoiceOption, TextToSpeechLanguage, SurahInfo } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { BackButton } from '@/components/back-button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


function SurahExplanation({ surah }: { surah: SurahInfo }) {
  const [selectedLanguage, setSelectedLanguage] = useState<TextToSpeechLanguage | 'arabic'>('english');
  
  const explanation = getSurahExplanation(surah.number, selectedLanguage);

  const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Hadar',
  };

  if (!explanation) {
    return null; // Don't render the card if no explanation is available for this Surah
  }

  return (
    <Tabs defaultValue="english" onValueChange={(value) => setSelectedLanguage(value as any)}>
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="english">English</TabsTrigger>
        <TabsTrigger value="hinglish">Hinglish</TabsTrigger>
        <TabsTrigger value="urdu">Urdu</TabsTrigger>
        <TabsTrigger value="arabic">Arabic</TabsTrigger>
      </TabsList>
      <TabsContent value={selectedLanguage} className="pt-4 space-y-4">
        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed" dir={selectedLanguage === 'arabic' || selectedLanguage === 'urdu' ? 'rtl' : 'ltr'}>
          {explanation}
        </p>
        {(selectedLanguage !== 'arabic') &&
            <TranslationAudioPlayer 
            text={explanation} 
            language={selectedLanguage} 
            voice={voiceForLanguage[selectedLanguage]}
            id={`${surah.number}-explanation-${selectedLanguage}`}
            >
            <Button variant="outline" size="sm">
                <Volume2 className="mr-2 h-4 w-4" /> 
                Listen
            </Button>
            </TranslationAudioPlayer>
        }
      </TabsContent>
    </Tabs>
  );
}


function AyahList({
  ayahs,
  language,
  voice
}: {
  ayahs: Ayah[],
  language: TextToSpeechLanguage;
  voice: VoiceOption;
}) {
  return (
    <div id="ayah-list-content" className="space-y-4">
      {ayahs.map((ayah, index) => (
        <AyahCard
          key={`${ayah.surahNumber}-${ayah.ayahNumber}-${language}-${index}`}
          ayah={ayah}
          language={language}
          voice={voice}
        />
      ))}
    </div>
  );
}

export function SurahPageClient({
  surah,
  initialAyahs,
  isPartial,
}: {
  surah: SurahInfo;
  initialAyahs: Ayah[];
  isPartial: boolean;
}) {
  const [language, setLanguage] = useState<TextToSpeechLanguage>('english');
  const [ayahs, setAyahs] = useState<Ayah[]>(initialAyahs);

  useEffect(() => {
    const currentLanguageAyahs = initialAyahs.map(ayah => ({
      ...ayah,
      translation: ayah.translations[language]
    }))
    setAyahs(currentLanguageAyahs);
  }, [language, initialAyahs]);

  const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Hadar',
  };

  return (
    <div className="space-y-8">
        <BackButton />
        <Card className="text-center p-8 shadow-sm">
            <CardHeader className="p-0">
                <h1 className="text-4xl font-bold font-arabic text-primary">
                {surah.name}
                </h1>
                <h2 className="text-3xl font-bold font-headline">
                {surah.englishName}
                </h2>
                <p className="text-muted-foreground text-lg">
                "{surah.englishNameTranslation}"
                </p>
                <div className="mt-4 flex justify-center items-center gap-4 flex-wrap">
                <Badge variant="outline">{surah.numberOfAyahs} Ayahs</Badge>
                <Badge variant="outline">{surah.revelationType}</Badge>
                </div>
            </CardHeader>
        </Card>

        {!isPartial && (
            <Card>
                <CardHeader>
                    <CardTitle>Surah Explanation (Tafseer)</CardTitle>
                </CardHeader>
                <CardContent>
                    <SurahExplanation surah={surah} />
                </CardContent>
            </Card>
        )}


        <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-4">
            <h2 className="text-2xl font-bold font-headline">Ayahs</h2>
            <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                <Label htmlFor="language-select">Translation</Label>
                <Select
                    value={language}
                    onValueChange={(value: TextToSpeechLanguage) =>
                        setLanguage(value)
                    }
                >
                    <SelectTrigger id="language-select" className="w-[180px]">
                    <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="urdu">Urdu</SelectItem>
                    <SelectItem value="hinglish">
                        Hinglish
                    </SelectItem>
                    </SelectContent>
                </Select>
                </div>
            </div>
            </div>
            <Suspense
                key={`${language}-${surah.number}`}
                fallback={<AyahListSkeleton />}
            >
            <AyahList
                ayahs={ayahs}
                language={language}
                voice={voiceForLanguage[language]}
            />
            </Suspense>
        </div>
    </div>
  );
}
