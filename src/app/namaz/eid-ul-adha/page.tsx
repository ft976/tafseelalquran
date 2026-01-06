
'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import type { VoiceOption, TextToSpeechLanguage } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { BackButton } from '@/components/back-button';

const eidPrayerSteps = [
  {
    step: 1,
    title: 'Niyyah (Intention)',
    description: 'Make the intention in your heart to perform the Eid prayer.',
  },
  {
    step: 2,
    title: 'First Rakat',
    description:
      'After the initial Takbir al-Ihram, the Imam will say three extra Takbirs. Raise your hands for each one. Then, the Imam will recite Surah Al-Fatihah and another Surah aloud. Complete the Rakat as usual.',
  },
  {
    step: 3,
    title: 'Second Rakat',
    description:
      'After the Imam recites from the Quran and before going into Ruku, he will say three extra Takbirs. Raise your hands for each one. Then, say a fourth Takbir to go into Ruku and complete the prayer as usual.',
  },
  {
    step: 4,
    title: 'Khutbah (Sermon)',
    description:
      "After the prayer, it is Sunnah to stay and listen to the Imam's two sermons.",
  },
];

const significanceContent = {
    english: 'Eid al-Adha commemorates the willingness of Prophet Ibrahim (Abraham) to sacrifice his son as an act of obedience to God. It is celebrated during the Hajj pilgrimage. The method of prayer for Eid al-Adha is identical to that of Eid al-Fitr: 2 Rakats with extra Takbirs, followed by a sermon (Khutbah).',
    hinglish: 'Eid al-Adha Prophet Ibrahim (Abraham) ke apne bete ko Allah ke hukm par qurban karne ki razamandi ki yaad dilata hai. Yeh Hajj ke dauran manaya jata hai. Eid al-Adha ki namaz ka tarika Eid al-Fitr jaisa hi hai: 2 Rakat, extra Takbiron ke saath, aur uske baad ek khutbah.',
    urdu: 'عید الاضحیٰ حضرت ابراہیم علیہ السلام کی اپنے بیٹے کو اللہ کے حکم پر قربان کرنے کی رضامندی کی یاد مناتی ہے۔ یہ حج کے دوران منائی جاتی ہے۔ عید الاضحیٰ کی نماز کا طریقہ عید الفطر جیسا ہی ہے: ۲ رکعت، اضافی تکبیروں کے ساتھ، اور اس کے بعد ایک خطبہ۔',
    arabic: 'عيد الأضحى يحيي ذكرى استعداد النبي إبراهيم للتضحية بابنه طاعةً لأمر الله. يتم الاحتفال به خلال موسم الحج. طريقة صلاة عيد الأضحى مطابقة لطريقة صلاة عيد الفطر: ركعتان مع تكبيرات إضافية، تليها خطبة.'
};

const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Rigel',
};

const duas = [
    { 
        name: 'Sana (Thana)', 
        arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ', 
        transliteration: 'Subhanakallahumma wa bihamdika wa tabarakasmuka, wa ta\'ala jadduka wa la ilaha ghairuk.',
        explanation: 'Yeh dua namaz ki shuruaat mein parhi jaati hai. Ismein hum Allah ki paaki aur tareef bayan karte hain, Uske naam ki barkat ka iqraar karte hain, aur kehte hain ke Uske siwa koi ibadat ke layaq nahi hai. Yeh namaz ke liye ek ruhani tayyari hai.'
    },
    { 
        name: 'Tashahhud (Attahiyat)', 
        arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّdًا عَبْدُهُ وَرَسُولُهُ', 
        transliteration: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat, as-salamu \'alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh, as-salamu \'alayna wa \'ala \'ibadillahis-salihin, ashhadu an la ilaha illallah wa ashhadu anna Muhammadan \'abduhu wa rasuluh.',
        explanation: 'Yeh dua doosri aur aakhri rakat mein baith kar parhi jaati hai. Yeh Allah ke liye tamam ibadatein, Prophet Muhammad (PBUH) par salam, aur Allah ke neik bandon par salam ka majmua hai. Iske aakhir mein hum shahada (gawahi) dete hain ke Allah ek hai aur Muhammad (PBUH) Uske bande aur Rasool hain.'
    },
    { 
        name: 'Durood-e-Ibrahim', 
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّdٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّdٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', 
        transliteration: 'Allahumma salli \'ala Muhammadin wa \'ala aali Muhammad, kama sallayta \'ala Ibrahima wa \'ala aali Ibrahim, innaka Hamidum Majid. Allahumma barik \'ala Muhammadin wa \'ala aali Muhammad, kama barakta \'ala Ibrahima wa \'ala aali Ibrahim, innaka Hamidum Majid.',
        explanation: 'Tashahhud ke baad yeh Durood parha jaata hai. Ismein hum Prophet Muhammad (PBUH) aur unki aal (family) par rehmat bhejte hain, bilkul waise hi jaise Prophet Ibrahim (AS) aur unki aal par bheji gayi thi. Yeh dua Prophets ki is azeem silsile ko yaad karne aur unke liye dua karne ka ek zariya hai.'
    },
    { 
        name: 'Dua after Durood', 
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 
        transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina \'adhaban-nar.',
        explanation: 'Yeh ek jaame dua hai jo aakhri qaida mein Durood ke baad parhi jaati hai. Ismein hum Allah se duniya aur aakhirat, dono ki bhalai maangte hain aur Jahannam ki aag se panah talab karte hain. Yeh dua Quran mein bhi aayi hai.'
    },
];

export default function EidUlAdhaPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Eid al-Adha Prayer
          </CardTitle>
          <CardDescription className="text-lg">
            A guide to the "Festival of Sacrifice" prayer.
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
                    <TranslationAudioPlayer text={significanceContent.english} language={'english'} voice={voiceForLanguage.english} id={'eid-adha-sig-en'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="hinglish" className="pt-4 space-y-4">
                    <p>{significanceContent.hinglish}</p>
                    <TranslationAudioPlayer text={significanceContent.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={'eid-adha-sig-hi'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.urdu}</p>
                    <TranslationAudioPlayer text={significanceContent.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={'eid-adha-sig-ur'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.arabic}</p>
                    <TranslationAudioPlayer text={significanceContent.arabic} language={'english'} voice={'Algenib'} id={'eid-adha-sig-ar'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> استمع إلى الشرح</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Pray Eid al-Adha</CardTitle>
          <CardDescription>
            The prayer is identical to Eid al-Fitr: 2 Rakats with 6 extra
            Takbirs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {eidPrayerSteps.map((step) => (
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
          <CardTitle>Duas &amp; Kalmas</CardTitle>
          <CardDescription>
              Common supplications recited during Namaz.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {duas.map((dua, index) => (
                <div key={index}>
                    <h3 className="font-semibold text-xl font-headline">{dua.name}</h3>
                    <p className="font-arabic text-2xl text-right my-2" dir="rtl">{dua.arabic}</p>
                    <p className="text-muted-foreground italic">{dua.transliteration}</p>
                    <Separator className="my-4" />
                    <p className="text-muted-foreground">{dua.explanation}</p>
                    {index < duas.length - 1 && <Separator className="mt-6" />}
                </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
