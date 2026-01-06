
'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import type { VoiceOption, TextToSpeechLanguage } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { BackButton } from '@/components/back-button';

const jummahDetails = {
  name: 'Jummah',
  rakats: [
    { type: 'Sunnah', count: 4, muakkadah: 'Muakkadah' },
    { type: 'Fard', count: 2 },
    { type: 'Sunnah', count: 4, muakkadah: 'Muakkadah' },
    { type: 'Nafl', count: 2 },
  ],
};

const howToPrayJummah = [
  {
    step: 1,
    title: 'Intention (Niyyah)',
    description: 'Make the intention for Jummah prayer.',
  },
  {
    step: 2,
    title: 'First Khutbah (Sermon)',
    description: "Listen attentively to the Imam's first sermon.",
  },
  {
    step: 3,
    title: 'Brief Sitting',
    description: 'The Imam sits for a short pause between the two sermons.',
  },
  {
    step: 4,
    title: 'Second Khutbah (Sermon)',
    description: "Listen attentively to the Imam's second sermon.",
  },
  {
    step: 5,
    title: 'Iqamah',
    description: 'The Iqamah is called for the Fard prayer.',
  },
  {
    step: 6,
    title: '2 Rakat Fard',
    description:
      'Pray 2 Rakat Fard prayer in congregation behind the Imam. The Imam will recite Surah Al-Fatihah and another Surah aloud.',
  },
  {
    step: 7,
    title: 'Post-Fard Prayers',
    description:
      'After the Fard prayer, complete the remaining Sunnah and Nafl prayers individually.',
  },
];

const significanceContent = {
    english: 'Jummah is the weekly congregational prayer held every Friday, replacing the Dhuhr prayer. It is an obligatory prayer for Muslim men. The Prophet Muhammad (peace be upon him) said: "The best day on which the sun has risen is Friday; on it Adam was created, on it he was made to enter Paradise, and on it he was expelled from it. And the Hour will not be established except on Friday."',
    hinglish: 'Jummah har Juma ko hone wali haftawar ijtemai namaz hai, jo Dhuhr ki namaz ki jagah leti hai. Yeh Musalman mardon ke liye ek farz namaz hai. Nabi Muhammad (sallallahu alaihi wa sallam) ne farmaya: "Behtareen din jis par suraj tuloo hua hai, Juma ka din hai; isi din Adam paida hue, isi din unhein Jannat mein dakhil kiya gaya, aur isi din unhein wahan se nikala gaya. Aur Qayamat Juma ke din ke siwa qayam nahi hogi."',
    urdu: 'جمعہ ہر جمعہ کو ہونے والی ہفتہ وار اجتماعی نماز ہے، جو ظہر کی نماز کی جگہ لیتی ہے۔ یہ مسلمان مردوں کے لیے ایک فرض نماز ہے۔ نبی محمد صلی اللہ علیہ وسلم نے فرمایا: "بہترین دن جس پر سورج طلوع ہوا ہے، جمعہ کا دن ہے۔ اسی دن آدم پیدا ہوئے، اسی دن انہیں جنت میں داخل کیا گیا، اور اسی دن انہیں وہاں سے نکالا گیا۔ اور قیامت جمعہ کے دن کے سوا قائم نہیں ہوگی۔"',
    arabic: 'الجمعة هي صلاة جماعية أسبوعية تقام كل يوم جمعة، لتحل محل صلاة الظهر. وهي صلاة واجبة على الرجال المسلمين. قال النبي محمد صلى الله عليه وسلم: "خير يوم طلعت عليه الشمس يوم الجمعة؛ فيه خلق آدم، وفيه أدخل الجنة، وفيه أخرج منها. ولا تقوم الساعة إلا في يوم الجمعة."'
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


export default function JummahPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Jummah Prayer
          </CardTitle>
          <CardDescription className="text-lg">
            A guide to the congregational Friday prayer.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Significance of Jummah</CardTitle>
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
                    <TranslationAudioPlayer text={significanceContent.english} language={'english'} voice={voiceForLanguage.english} id={'jummah-sig-en'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="hinglish" className="pt-4 space-y-4">
                    <p>{significanceContent.hinglish}</p>
                    <TranslationAudioPlayer text={significanceContent.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={'jummah-sig-hi'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.urdu}</p>
                    <TranslationAudioPlayer text={significanceContent.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={'jummah-sig-ur'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.arabic}</p>
                    <TranslationAudioPlayer text={significanceContent.arabic} language={'english'} voice={'Algenib'} id={'jummah-sig-ar'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> استمع إلى الشرح</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rakat Summary</CardTitle>
          <CardDescription>
            The prayer consists of 2 Rakat Fard (in congregation) preceded and followed by Sunnah prayers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {jummahDetails.rakats.map((rakat, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg text-center bg-muted/50"
              >
                <p className="font-bold text-lg">
                  {rakat.count} {rakat.type}
                </p>
                {rakat.muakkadah && (
                  <Badge variant="default">{rakat.muakkadah}</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Pray Jummah</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {howToPrayJummah.map((step) => (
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
