
'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import type { VoiceOption, TextToSpeechLanguage } from '@/lib/types';
import { BackButton } from '@/components/back-button';

const istikharaSteps = [
  {
    step: 1,
    title: 'Perform Wudu',
    description: 'Perform ablution as you would for any other prayer.',
  },
  {
    step: 2,
    title: 'Pray 2 Rakats Nafl',
    description:
      'Offer a two-Rakat voluntary prayer. It is recommended to recite Surah Al-Kafirun in the first Rakat and Surah Al-Ikhlas in the second, after Surah Al-Fatihah.',
  },
  {
    step: 3,
    title: 'Recite the Dua of Istikhara',
    description:
      'After completing the prayer, raise your hands and recite the specific Dua of Istikhara with sincerity and focus.',
  },
  {
    step: 4,
    title: 'Follow Your Inclination',
    description:
      'After the prayer, you should feel an inclination in your heart towards one direction or another. You may also see a dream. Follow the path that your heart feels content with.',
  },
];

const istikharaDua = {
  name: 'Dua al-Istikhara',
  arabic:
    'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ...',
  transliteration:
    "Allahumma inni astakhiruka bi ‘ilmika, wa astaqdiruka bi qudratika, wa as’aluka min fadlikal-‘azim. Fa-innaka taqdiru wa la aqdiru, wa ta’lamu wa la a’lamu, wa anta ‘allamul-ghuyub...",
  translation:
    'O Allah, I seek Your guidance [in making a choice] by virtue of Your knowledge, and I seek ability by virtue of Your power, and I ask You of Your great bounty. For You have power, and I do not. You know, and I do not. You are the Knower of the unseen...',
  explanation: 'Yeh Istikhara ki dua hai. Ismein hum Allah se unke ilm ke zariye behtari talab karte hain aur unki qudrat se taaqat maangte hain. Hum iqraar karte hain ke Allah sab kuch jaanta hai aur har cheez par qadir hai, jabki hum nahi hain. Is dua ke zariye hum apna mamla Allah ke supurd karte hain aur unse behtareen faisle ki taraf rahnumai maangte hain.'
};

const significanceContent = {
    english: 'Salat al-Istikhara is a voluntary prayer performed to seek guidance from Allah when one is faced with a decision and is unsure about the right course of action. It is a way of entrusting the matter to Allah and asking for His wisdom to guide you to what is best.',
    hinglish: 'Salat al-Istikhara ek nafil namaz hai jo Allah se hidayat talab karne ke liye padhi jati hai jab koi shakhs kisi faisle ka samna kar raha ho aur sahi raste ke bare mein ghair yaqeeni ho. Yeh mamle ko Allah ke supurd karne aur uski hikmat se behtareen raste ki taraf rahnumai mangne ka ek zariya hai.',
    urdu: 'صلوٰۃ الاستخارہ ایک نفل نماز ہے جو اللہ سے ہدایت طلب کرنے کے لیے ادا کی جاتی ہے جب کوئی شخص کسی فیصلے کا سامنا کر رہا ہو اور صحیح راستے کے بارے میں غیر یقینی ہو۔ یہ معاملہ اللہ کے سپرد کرنے اور اس کی حکمت سے بہترین راستے کی طرف رہنمائی مانگنے کا ایک ذریعہ ہے۔',
    arabic: 'صلاة الاستخارة هي صلاة نافلة تُؤَدَّى لطلب الهداية من الله عندما يواجه الإنسان قرارًا ويكون غير متأكد من المسار الصحيح. إنها وسيلة لتفويض الأمر إلى الله وطلب حكمته لإرشادك إلى ما هو أفضل.'
};

const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Rigel',
};


export default function IstikharaPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Salat al-Istikhara
          </CardTitle>
          <CardDescription className="text-lg">
            The Prayer for Seeking Guidance
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Significance</CardTitle>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="english">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="english">English</TabsTrigger>
                    <TabsTrigger value="hinglish">Hinglish</TabsTrigger>
                    <TabsTrigger value="urdu">Urdu</TabsTrigger>
                    <TabsTrigger value="arabic">Arabic</TabsTrigger>
                </TabsList>
                <TabsContent value="english" className="pt-4 space-y-4">
                    <p>{significanceContent.english}</p>
                    <TranslationAudioPlayer text={significanceContent.english} language={'english'} voice={voiceForLanguage.english} id={'istikhara-sig-en'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="hinglish" className="pt-4 space-y-4">
                    <p>{significanceContent.hinglish}</p>
                    <TranslationAudioPlayer text={significanceContent.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={'istikhara-sig-hi'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.urdu}</p>
                    <TranslationAudioPlayer text={significanceContent.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={'istikhara-sig-ur'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.arabic}</p>
                    <TranslationAudioPlayer text={significanceContent.arabic} language={'english'} voice={'Algenib'} id={'istikhara-sig-ar'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> استمع إلى الشرح</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Pray Istikhara</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {istikharaSteps.map((step) => (
              <div key={step.step} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{istikharaDua.name}</CardTitle>
          <CardDescription>
            The full dua is quite long; this is the beginning. It should be
            recited completely.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p
              className="font-arabic text-2xl text-right my-2"
              dir="rtl"
            >
              {istikharaDua.arabic}
            </p>
            <p className="text-muted-foreground italic my-2">
              {istikharaDua.transliteration}
            </p>
            <Separator className="my-4" />
            <p className="text-muted-foreground">{istikharaDua.translation}</p>
            <Separator className="my-4" />
            <p className="text-muted-foreground">{istikharaDua.explanation}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
