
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

const tahajjudSteps = [
  {
    step: 1,
    title: 'Awaken in the Last Third of the Night',
    description:
      'The most virtuous time for Tahajjud is the last third of the night, before Fajr prayer.',
  },
  {
    step: 2,
    title: 'Make Wudu (Ablution)',
    description: 'Perform wudu as you would for any other prayer.',
  },
  {
    step: 3,
    title: 'Niyyah (Intention)',
    description:
      'Make the sincere intention in your heart to pray Tahajjud for the sake of Allah.',
  },
  {
    step: 4,
    title: 'Pray in Units of Two Rakats',
    description:
      'Tahajjud is prayed in sets of two Rakats. You can pray as many as you wish, with a minimum of two.',
  },
  {
    step: 5,
    title: 'Recite Quran',
    description:
      'It is recommended to have lengthy recitation in the Qiyam (standing) position, as much as is easy for you.',
  },
  {
    step: 6,
    title: 'Make Dua',
    description:
      'After the prayer, it is a highly recommended time to make personal supplications (Dua) to Allah, as this is a time when duas are readily accepted.',
  },
  {
    step: 7,
    title: 'Conclude with Witr',
    description:
      'If you have not prayed Witr with Isha, it is recommended to conclude your night prayers with the Witr prayer.',
  },
];

const significanceContent = {
    english: 'Tahajjud, also known as the "night prayer", is a voluntary prayer performed by followers of Islam. It is not one of the five obligatory prayers, but it is highly recommended and brings great reward. Allah says in the Quran (Surah Al-Isra, 17:79): "And from [part of] the night, pray with it as an additional [worship] for you; it is expected that your Lord will resurrect you to a praised station."',
    hinglish: 'Tahajjud, jise "raat ki namaz" bhi kaha jata hai, Islam ke मानने वालों ke dwara ada ki jane wali ek nafil namaz hai. Yeh paanch farz namazon mein se ek nahi hai, lekin iski bahut zyada sifarish ki jati hai aur iska ajar bhi bahut bada hai. Allah Quran mein (Surah Al-Isra, 17:79) farmata hai: "Aur raat ke kuch hisse mein, iske saath namaz padho, yeh tumhare liye ek izafi [ibadat] hai; ummeed hai ke tumhara Rab tumhein ek maqaam-e-mahmood par uthayega."',
    urdu: 'تہجد، جسے "رات کی نماز" بھی کہا جاتا ہے، اسلام کے پیروکاروں کی طرف سے ادا کی جانے والی ایک نفل نماز ہے۔ یہ پانچ فرض نمازوں میں سے ایک نہیں ہے، لیکن اس کی بہت زیادہ سفارش کی جاتی ہے اور اس کا اجر بھی بہت بڑا ہے۔ اللہ قرآن میں (سورہ الاسراء، ۱۷:۷۹) فرماتا ہے: "اور رات کے کچھ حصے میں، اس کے ساتھ نماز پڑھو، یہ تمہارے لیے ایک اضافی [عبادت] ہے؛ امید ہے کہ تمہارا رب تمہیں ایک مقام محمود پر اٹھائے گا۔"',
    arabic: 'التهجد، المعروف أيضًا بـ "صلاة الليل"، هو صلاة نافلة يؤديها أتباع الإسلام. ليست من الصلوات الخمس المفروضة، ولكنها مستحبة للغاية وتجلب أجرًا عظيمًا. يقول الله في القرآن (سورة الإسراء، ١٧:٧٩): "وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَكَ عَسَى أَنْ يَبْعَثَكَ رَبُّكَ مَقَامًا مَحْمُودًا".'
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

export default function TahajjudPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary">
            Tahajjud Prayer
          </CardTitle>
          <CardDescription className="text-lg">
            A guide to the voluntary night prayer.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Significance of Tahajjud</CardTitle>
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
                    <TranslationAudioPlayer text={significanceContent.english} language={'english'} voice={voiceForLanguage.english} id={'tahajjud-sig-en'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="hinglish" className="pt-4 space-y-4">
                    <p>{significanceContent.hinglish}</p>
                    <TranslationAudioPlayer text={significanceContent.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={'tahajjud-sig-hi'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.urdu}</p>
                    <TranslationAudioPlayer text={significanceContent.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={'tahajjud-sig-ur'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
                <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                    <p>{significanceContent.arabic}</p>
                    <TranslationAudioPlayer text={significanceContent.arabic} language={'english'} voice={'Algenib'} id={'tahajjud-sig-ar'}>
                        <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> استمع إلى الشرح</Button>
                    </TranslationAudioPlayer>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rakat Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 border rounded-lg text-center bg-muted/50">
            <p className="font-bold text-lg">Minimum 2 Rakats</p>
            <p className="text-muted-foreground">
              Typically prayed in units of two. There is no maximum limit.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Pray Tahajjud</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tahajjudSteps.map((step) => (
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
