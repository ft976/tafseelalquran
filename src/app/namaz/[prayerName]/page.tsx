


import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TranslationAudioPlayer } from '@/components/translation-audio-player';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import type { VoiceOption, TextToSpeechLanguage } from '@/lib/types';
import { BackButton } from '@/components/back-button';


type Rakat = {
    type: 'Sunnah' | 'Fard' | 'Nafl' | 'Witr';
    count: number;
    muakkadah?: 'Muakkadah' | 'Ghair Muakkadah';
};

interface PrayerDetails {
    name: string;
    rakats: Rakat[];
    significance: Record<TextToSpeechLanguage | 'arabic', string>;
}

const prayerDetails: { [key: string]: PrayerDetails } = {
    fajr: {
        name: 'Fajr',
        rakats: [
            { type: 'Sunnah', count: 2, muakkadah: 'Muakkadah' },
            { type: 'Fard', count: 2 },
        ],
        significance: {
            english: "The Fajr prayer is the first of the five daily prayers. It is performed before sunrise and holds great significance, mentioned in the Quran as a time of special blessings and divine witness.",
            hinglish: "Fajr ki namaz paanch rozana namazon mein se pehli hai. Yeh suraj nikalne se pehle ada ki jaati hai aur iski badi ahmiyat hai, Quran mein isko khas barkaton aur ilahi gawahi ka waqt bataya gaya hai.",
            urdu: "فجر کی نماز پانچ روزانہ نمازوں میں سے پہلی ہے۔ یہ سورج طلوع ہونے سے پہلے ادا کی جاتی ہے اور اس کی بڑی اہمیت ہے، قرآن میں اسے خاص برکتوں اور الہی گواہی کا وقت بتایا گیا ہے۔",
            arabic: "صلاة الفجر هي أولى الصلوات الخمس اليومية. تُؤَدَّى قبل شروق الشمس ولها أهمية كبيرة، وقد ذُكِرَت في القرآن كوقت للبركات الخاصة والشهادة الإلهية."
        }
    },
    dhuhr: {
        name: 'Dhuhr',
        rakats: [
            { type: 'Sunnah', count: 4, muakkadah: 'Muakkadah' },
            { type: 'Fard', count: 4 },
            { type: 'Sunnah', count: 2, muakkadah: 'Muakkadah' },
            { type: 'Nafl', count: 2 },
        ],
        significance: {
            english: "The Dhuhr prayer is the second daily prayer, performed after the sun passes its zenith. It offers a spiritual break during the workday, allowing believers to reconnect with Allah.",
            hinglish: "Dhuhr ki namaz doosri rozana namaz hai, jo suraj ke zawal ke baad ada ki jaati hai. Yeh kaam ke din mein ek ruhani waqfa faraham karti hai, jisse momin Allah se dubara rabta qaim kar sakte hain.",
            urdu: "ظہر کی نماز دوسری روزانہ نماز ہے، جو سورج کے زوال کے بعد ادا کی جاتی ہے۔ یہ کام کے دن میں ایک روحانی وقفہ فراہم کرتی ہے، جس سے مومن اللہ سے دوبارہ رابطہ قائم کر سکتے ہیں۔",
            arabic: "صلاة الظهر هي الصلاة اليومية الثانية، وتُؤَدَّى بعد زوال الشمس. إنها توفر استراحة روحية خلال يوم العمل، مما يسمح للمؤمنين بإعادة الاتصال بالله."
        }
    },
    asr: {
        name: 'Asr',
        rakats: [
            { type: 'Sunnah', count: 4, muakkadah: 'Ghair Muakkadah' },
            { type: 'Fard', count: 4 },
        ],
        significance: {
            english: "The Asr prayer is the third daily prayer, performed in the late afternoon. The Quran emphasizes the importance of the 'middle prayer,' which many scholars interpret as Asr, highlighting its value.",
            hinglish: "Asr ki namaz teesri rozana namaz hai, jo dopehar ke akhir mein ada ki jaati hai. Quran 'darmiyani namaz' ki ahmiyat par zor deta hai, jise bahut se ulama Asr samajhte hain, iski qadr o qeemat ko ujagar karte hue.",
            urdu: "عصر کی نماز تیسری روزانہ نماز ہے، جو سہ پہر میں ادا کی جاتی ہے۔ قرآن 'درمیانی نماز' کی اہمیت پر زور دیتا ہے، جسے بہت سے علماء عصر سمجھتے ہیں، اس کی قدر و قیمت کو اجاگر کرتے ہوئے.",
            arabic: "صلاة العصر هي الصلاة اليومية الثالثة، وتُؤَدَّى في وقت متأخر من بعد الظهر. يؤكد القرآن على أهمية 'الصلاة الوسطى'، والتي يفسرها كثير من العلماء بأنها صلاة العصر، مما يسلط الضوء على قيمتها."
        }
    },
    maghrib: {
        name: 'Maghrib',
        rakats: [
            { type: 'Fard', count: 3 },
            { type: 'Sunnah', count: 2, muakkadah: 'Muakkadah' },
            { type: 'Nafl', count: 2 },
        ],
        significance: {
            english: "The Maghrib prayer is the fourth daily prayer, performed just after sunset. It marks the end of the fasting day during Ramadan and is a time for reflection and gratitude.",
            hinglish: "Maghrib ki namaz chauthi rozana namaz hai, jo suraj ghuroob hone ke aain baad ada ki jaati hai. Yeh Ramadan mein roze ke din ke ikhtitam ka nishan hai aur ghaur o fikr aur shukrguzari ka waqt hai.",
            urdu: "مغرب کی نماز چوتھی روزانہ نماز ہے، جو سورج غروب ہونے کے فوراً بعد ادا کی جاتی ہے۔ یہ رمضان میں روزے کے دن کے اختتام کی نشاندہی کرتی ہے اور غور و فکر اور شکرگزاری کا وقت ہے۔",
            arabic: "صلاة المغرب هي الصلاة اليومية الرابعة، وتُؤَدَّى مباشرة بعد غروب الشمس. إنها تمثل نهاية يوم الصيام خلال شهر رمضان وهي وقت للتأمل والشكر."
        }
    },
    isha: {
        name: 'Isha',
        rakats: [
            { type: 'Sunnah', count: 4, muakkadah: 'Ghair Muakkadah' },
            { type: 'Fard', count: 4 },
            { type: 'Sunnah', count: 2, muakkadah: 'Muakkadah' },
            { type: 'Nafl', count: 2 },
            { type: 'Witr', count: 3 },
            { type: 'Nafl', count: 2 },
        ],
        significance: {
            english: "The Isha prayer is the fifth and final daily prayer, performed at night. It concludes the day's worship and is followed by a period of rest, emphasizing the balance between spiritual devotion and worldly life.",
            hinglish: "Isha ki namaz paanchvi aur aakhri rozana namaz hai, jo raat mein ada ki jaati hai. Yeh din ki ibadat ka ikhtitam karti hai aur iske baad aaram ka waqt hota hai, jo ruhani lagan aur duniyawi zindagi ke beech tawazun par zor deta hai.",
            urdu: "عشاء کی نماز پانچویں اور آخری روزانہ نماز ہے، جو رات میں ادا کی جاتی ہے۔ یہ دن کی عبادت کا اختتام کرتی ہے اور اس کے بعد آرام کا وقت ہوتا ہے، جو روحانی لگن اور دنیاوی زندگی کے بیچ توازن پر زور دیتا ہے۔",
            arabic: "صلاة العشاء هي الصلاة اليومية الخامسة والأخيرة، وتُؤَدَّى في الليل. تختتم عبادة اليوم وتليها فترة من الراحة، مما يؤكد على التوازن بين العبادة الروحية والحياة الدنيوية."
        }
    },
    witr: {
        name: 'Witr',
        rakats: [
            { type: 'Witr', count: 1 },
        ],
        significance: {
            english: "The Witr prayer is a special night prayer that is considered the seal of the daily prayers. It is performed after Isha and before Fajr, and is highly recommended. The Prophet Muhammad (PBUH) emphasized its importance and performed it regularly.",
            hinglish: "Witr namaz ek khas raatri namaz hai jo rozana namazon ki muhr ki tarah maani jaati hai. Yeh Isha ke baad aur Fajr se pehle ada ki jaati hai, aur iski bahut si sunnat hai. Prophet Muhammad (PBUH) ne iski ahmiyat par zor diya aur isko niyamit taur par ada kiya.",
            urdu: "وتر نماز ایک خاص راتری نماز ہے جو روزانہ نمازوں کی مہر کی طرح معنی جاتی ہے۔ یہ عشاء کے بعد اور فجر سے پہلے ادا کی جاتی ہے، اور اس کی بہت سی سنت ہے۔ نبی محمد (صلی اللہ علیہ وسلم) نے اس کی اہمیت پر زور دیا اور اس کو باقاعدگی سے ادا کیا۔",
            arabic: "صلاة الوتر هي صلاة ليلية خاصة تعتبر ختام الصلوات اليومية. تُؤَدَّى بعد العشاء وقبل الفجر، وهي مستحبة جداً. أكد النبي محمد (صلى الله عليه وسلم) على أهميتها وكان يؤديها بانتظام."
        }
    },
};

const voiceForLanguage: Record<TextToSpeechLanguage, VoiceOption> = {
    english: 'Algenib',
    urdu: 'Hadar',
    hinglish: 'Rigel',
};

const howToPraySteps = [
    {
        step: 1,
        title: 'Niyyah (Intention)',
        description: 'Make the intention in your heart to perform the prayer.',
    },
    {
        step: 2,
        title: 'Takbir al-Ihram',
        description: 'Raise your hands to your ears and say "Allahu Akbar" (God is the Greatest).',
    },
    {
        step: 3,
        title: 'Qiyam (Standing)',
        description: 'Fold your hands over your chest. Recite the Sana, then Surah Al-Fatihah, followed by another Surah.',
    },
    {
        step: 4,
        title: 'Ruku (Bowing)',
        description: 'Say "Allahu Akbar" and bow down. Keep your back straight and say "Subhana Rabbiyal Azim" (Glory be to my Lord, the Almighty) three times.',
    },
    {
        step: 5,
        title: 'Qawmah (Standing from Ruku)',
        description: 'Rise from bowing and say "Sami\'Allahu liman hamidah" (God hears those who praise Him), then "Rabbana lakal hamd" (Our Lord, to You is all praise).',
    },
    {
        step: 6,
        title: 'Sujud (Prostration)',
        description: 'Say "Allahu Akbar" and go into prostration. Say "Subhana Rabbiyal A\'la" (Glory be to my Lord, the Most High) three times.',
    },
    {
        step: 7,
        title: 'Jalsa (Sitting between Sujud)',
        description: 'Say "Allahu Akbar" and sit up. Then say "Allahu Akbar" and perform a second Sujud.',
    },
    {
        step: 8,
        title: 'Stand for Second Rakat',
        description: 'Say "Allahu Akbar" and stand up for the second Rakat, repeating steps 3-7.',
    },
    {
        step: 9,
        title: 'Tashahhud (Sitting)',
        description: 'After the second Sujud of the second Rakat, sit and recite the Tashahhud (Attahiyat), Durood-e-Ibrahim, and a final dua.',
    },
    {
        step: 10,
        title: 'Salam (Conclusion)',
        description: 'Turn your face to the right and say "Assalamu Alaikum wa Rahmatullah," then to the left and say it again to conclude the prayer.',
    },
];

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

export default async function PrayerPage({
    params,
}: {
    params: Promise<{ prayerName: string }>;
}) {
    const { prayerName } = await params;
    const prayer = prayerDetails[prayerName];

    if (!prayer) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <BackButton />
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold font-headline text-primary">
                        {prayer.name} Prayer
                    </CardTitle>
                    <CardDescription className="text-lg">
                        A guide to performing the {prayer.name} prayer.
                    </CardDescription>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Significance of {prayer.name}</CardTitle>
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
                            <p>{prayer.significance.english}</p>
                            <TranslationAudioPlayer text={prayer.significance.english} language={'english'} voice={voiceForLanguage.english} id={`${prayerName}-sig-en`}>
                                <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                            </TranslationAudioPlayer>
                        </TabsContent>
                        <TabsContent value="hinglish" className="pt-4 space-y-4">
                            <p>{prayer.significance.hinglish}</p>
                            <TranslationAudioPlayer text={prayer.significance.hinglish} language={'hinglish'} voice={voiceForLanguage.hinglish} id={`${prayerName}-sig-hi`}>
                                <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> Listen to Explanation</Button>
                            </TranslationAudioPlayer>
                        </TabsContent>
                        <TabsContent value="urdu" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                            <p>{prayer.significance.urdu}</p>
                            <TranslationAudioPlayer text={prayer.significance.urdu} language={'urdu'} voice={voiceForLanguage.urdu} id={`${prayerName}-sig-ur`}>
                                <Button variant="outline" size="sm"><Volume2 className="mr-2 h-4 w-4" /> وضاحت سنیں</Button>
                            </TranslationAudioPlayer>
                        </TabsContent>
                        <TabsContent value="arabic" className="pt-4 font-arabic text-right space-y-4" dir="rtl">
                            <p>{prayer.significance.arabic}</p>
                            <TranslationAudioPlayer text={prayer.significance.arabic} language={'english'} voice={'Algenib'} id={`${prayerName}-sig-ar`}>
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
                    <div className="flex flex-wrap gap-4">
                        {prayer.rakats.map((rakat, index) => (
                            <div key={index} className="p-4 border rounded-lg text-center bg-muted/50">
                                <p className="font-bold text-lg">{rakat.count} {rakat.type}</p>
                                {rakat.muakkadah && <Badge variant={rakat.muakkadah === 'Muakkadah' ? 'default' : 'secondary'}>{rakat.muakkadah}</Badge>}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>How to Pray (2-Rakat Example)</CardTitle>
                    <CardDescription>
                        This is a general guide for a 2-Rakat prayer (e.g., Fajr Fard). The number of Rakats and sitting positions will vary for other prayers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {howToPraySteps.map(step => (
                            <div key={step.step} className="flex gap-4 items-start">
                                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">{step.step}</div>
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
                    <CardTitle>Duas & Kalmas</CardTitle>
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
