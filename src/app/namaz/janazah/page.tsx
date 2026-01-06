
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


const janazahSteps = [
  {
    step: 1,
    title: 'Niyyah (Intention)',
    description: 'Make the intention to pray the funeral prayer for the deceased.',
  },
  {
    step: 2,
    title: 'First Takbir',
    description:
      'Say "Allahu Akbar" while raising your hands. Then, fold your hands and recite the Sana (Thana) silently.',
  },
  {
    step: 3,
    title: 'Second Takbir',
    description:
      'Say "Allahu Akbar" again (without raising hands). Recite Durood-e-Ibrahim (the same as in regular prayer).',
  },
  {
    step: 4,
    title: 'Third Takbir',
    description:
      'Say "Allahu Akbar" again. Recite the specific Dua for the deceased. There are different duas for an adult male/female and a child.',
  },
  {
    step: 5,
    title: 'Fourth Takbir',
    description: 'Say "Allahu Akbar" for the last time.',
  },
  {
    step: 6,
    title: 'Salam',
    description:
      'Turn your head to the right and say "Assalamu Alaikum wa Rahmatullah," then turn to the left and say it again to conclude the prayer.',
  },
];

const janazahDuas = [
  {
    name: 'Dua for an Adult',
    arabic:
      'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا...',
    transliteration:
      "Allahum-maghfir li-hayyina wa mayyitina, wa shahidina wa gha'ibina, wa saghirina wa kabirina, wa dhakarina wa unthana...",
    translation:
      'O Allah, forgive our living and our dead, those present and those absent, our young and our old, our males and our females...',
    explanation: 'Yeh dua mayyat ke liye maghfirat talab karne ke liye hai. Ismein hum ismein Allah se apne zinda aur faut shuda, hazir aur ghayab, chote aur bade, mard aur aurat sabki maghfirat maangte hain. Yeh ek jaame dua hai jo ummat ke tamam logon ko shamil karti hai.'
  },
  {
    name: 'Dua for a Boy (Child)',
    arabic: 'اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا وَسَلَفًا وَأَجْرًا',
    transliteration: "Allahum-maj'alhu lana faratan wa salafan wa ajra.",
    translation:
      'O Allah, make him for us a forerunner, a predecessor, and a source of reward.',
    explanation: 'Jab kisi na-baligh ladke ka inteqal ho jaye, toh uske Janaze mein yeh dua parhi jaati hai. Hum Allah se dua karte hain ke woh is bachche ko hamare liye aakhirat mein aage bheja gaya samaan, pesh-ru, aur ajr ka zariya bana de. Kyunki bachche masoom hote hain, unke liye maghfirat nahi balki unhe apne walidein ke liye ajar ka zariya banane ki dua ki jaati hai.'
  },
  {
    name: 'Dua for a Girl (Child)',
    arabic: 'اللَّهُمَّ اجْعَلْهَا لَنَا فَرَطًا وَسَلَفًا وَأَجْرًا',
    transliteration: "Allahum-maj'alha lana faratan wa salafan wa ajra.",
    translation:
      'O Allah, make her for us a forerunner, a predecessor, and a source of reward.',
      explanation: 'Yeh dua na-baligh ladki ke inteqal par Janaze mein parhi jaati hai. Iska mafhoom bhi wahi hai jo ladke ke liye hai: ke Allah is bachchi ko hamare liye aakhirat mein pesh-ru, aur ajr ka sabab bana de.'
  },
];

const significanceContent = {
    english: 'Salat al-Janazah is a collective obligation (Fard Kifayah) upon Muslims. If some Muslims perform it, the obligation is removed from the rest. It is a prayer to seek pardon for the deceased and all deceased Muslims. It is unique in that it is performed standing only, without any Ruku (bowing) or Sujud (prostration).',
    hinglish: 'Salat al-Janazah Musalmanon par ek ijtemai farz (Fard Kifayah) hai. Agar kuch Musalman ise ada kar lete hain, to baqi logon se yeh zimmedari uth jati hai. Yeh mayyat aur tamam marhoom Musalmanon ke liye maghfirat talab karne ki namaz hai. Yeh is lihaz se munfarid hai ke yeh sirf khade hokar ada ki jati hai, ismein koi Ruku (jhukna) ya Sujud (sajda) nahi hota.',
    urdu: 'صلوٰۃ الجنازہ مسلمانوں پر ایک اجتماعی فرض (فرض کفایہ) ہے۔ اگر کچھ مسلمان اسے ادا کر لیں تو باقی لوگوں سے یہ ذمہ داری اٹھ جاتی ہے۔ یہ میت اور تمام مرحوم مسلمانوں کے لیے مغفرت طلب کرنے کی نماز ہے۔ یہ اس لحاظ سے منفرد ہے کہ یہ صرف کھڑے ہو کر ادا کی جاتی ہے، اس میں کوئی رکوع یا سجود نہیں ہوتا۔',
    arabic: 'صلاة الجنازة هي فرض كفاية على المسلمين. إذا قام بها بعض المسلمين، سقطت عن الباقين. إنها صلاة لطلب المغفرة للمتوفى وجميع موتى المسلمين. وهي فريدة من نوعها حيث أنها تُؤَدَّى وقوفًا فقط، بدون ركوع أو سجود.'
};

const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Rigel',
};

export default function JanazahPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Salat al-Janazah
          </CardTitle>
          <CardDescription className="text-lg">
            The Islamic Funeral Prayer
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
                    <TranslationAudioPlayer text={significanceContent.english} language={'english'} voice={voiceForLanguage.english} id={'janazah-sig-en'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="hinglish" className="pt-4 space-y-4">
                    <p>{significanceContent.hinglish}</p>
                    <TranslationAudioPlayer text={significanceContent.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={'janazah-sig-hi'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.urdu}</p>
                    <TranslationAudioPlayer text={significanceContent.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={'janazah-sig-ur'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.arabic}</p>
                    <TranslationAudioPlayer text={significanceContent.arabic} language={'english'} voice={'Algenib'} id={'janazah-sig-ar'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> استمع إلى الشرح</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Pray Janazah</CardTitle>
          <CardDescription>
            Performed in congregation, consisting of four Takbirs while
            standing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {janazahSteps.map((step) => (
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
          <CardTitle>Duas for the Deceased</CardTitle>
          <CardDescription>Recited after the third Takbir.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {janazahDuas.map((dua, index) => (
            <div key={index}>
              <h3 className="font-semibold text-xl font-headline">
                {dua.name}
              </h3>
              <p
                className="font-arabic text-2xl text-right my-2"
                dir="rtl"
              >
                {dua.arabic}
              </p>
              <p className="text-muted-foreground italic my-2">
                {dua.transliteration}
              </p>
              <Separator className="my-4" />
              <p className="text-muted-foreground">{dua.translation}</p>
              <Separator className="my-4" />
              <p className="text-muted-foreground">{dua.explanation}</p>
              {index < janazahDuas.length - 1 && (
                <Separator className="mt-6" />
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
