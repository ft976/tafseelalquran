
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Droplets } from 'lucide-react';

const wuduSteps = [
    { title: "Niyyah (Dil mein niyat karein)", description: "Wudu shuru karne se pehle dil mein yeh niyat karein ke aap Allah ki ibadat (jaise Namaz) ke liye paaki haasil kar rahe hain." },
    { title: "Bismillah kahein", description: "Wudu 'Bismillah' keh kar shuru karein." },
    { title: "Haathon ko dhoye (3 baar)", description: "Dono haathon ko kalaiyon (wrists) tak 3 baar dhoye." },
    { title: "Kulli karein (3 baar)", description: "3 baar paani munh mein le kar acchi tarah ghumaayein aur saaf karein." },
    { title: "Naak mein paani daalein (3 baar)", description: "3 baar naak mein paani chadhayein aur ulte haath se naak saaf karein." },
    { title: "Chehra dhoye (3 baar)", description: "Apne poore chehre ko peshani ke baalon se thodi ke neeche tak, aur ek kaan ki lau se doosre tak 3 baar dhoye." },
    { title: "Kohniyon tak haath dhoye (3 baar)", description: "Pehle daahina (right) haath aur phir baayan (left) haath, ungliyon se shuru karke kohniyon (elbows) samet 3 baar dhoye." },
    { title: "Sar ka Masah karein (1 baar)", description: "Apne geele haathon ko peshani se peeche guddi tak le jaayein aur phir wapas peshani tak laayein. Yeh ek hi baar karna hai." },
    { title: "Kaanon ka Masah karein (1 baar)", description: "Shahadat ki ungliyon se kaano ke andar aur anguthon se kaano ke bahar masah karein." },
    { title: "Pairon ko dhoye (3 baar)", description: "Pehle daahina pair aur phir baayan pair, takhnon (ankles) samet 3 baar acchi tarah dhoye." },
];

const wuduBreakers = [
    "Peshāb ya Pakhana karna (Urinating or defecating).",
    "Hawa kharij hona (Passing wind).",
    "Gehri neend so jaana, jismein hosh baaqi na rahe.",
    "Behosh ho jaana, pagalpan, ya nasha taari ho jaana.",
    "Sharamgah (private parts) ko baghair kisi aad (barrier) ke haath lagana.",
];

const ghuslSteps = [
    { title: "Niyyah (Dil mein niyat karein)", description: "Ghusl shuru karne se pehle dil mein paaki haasil karne ki niyat karein." },
    { title: "Bismillah kahein", description: "Ghusl 'Bismillah' keh kar shuru karein." },
    { title: "Jism ki gandagi dhoye", description: "Agar jism par koi gandagi (najasat) lagi ho, toh use pehle saaf kar lein." },
    { title: "Wudu karein", description: "Namaz jaisa mukammal wudu karein. Pair dhona aakhir tak mu'akhkhar kar sakte hain." },
    { title: "Sar par paani daalein (3 baar)", description: "Sar par 3 baar paani daalein aur baalon ki jadon tak acchi tarah mal lein." },
    { title: "Poore jism par paani bahayein", description: "Pehle jism ke daahine (right) hisse par, phir baayein (left) hisse par paani bahayein. Is baat ka khayal rakhein ke jism ka koi bhi hissa, jaise baghal ya naaf, sookha na reh jaaye." },
];

const ghuslBreakers = [
    "Jima (intercourse) karna, chahe inzal (discharge) ho ya na ho.",
    "Inzal (ejaculation) hona (mani ka nikalna), neend mein ya jaagte hue, shehwat ke saath.",
    "Haiz (menstruation) ka khoon aane ke baad.",
    "Nifas (post-natal bleeding) ka khoon aane ke baad.",
];

export function PurityGuide() {
  return (
    <section>
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Droplets className="h-8 w-8 text-primary" />
                    <CardTitle className="text-3xl font-bold font-headline">Guide to Purification (Taharah)</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="wudu" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="wudu">Wudu (Ablution)</TabsTrigger>
                        <TabsTrigger value="ghusl">Ghusl (Full Bath)</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="wudu" className="mt-4">
                        <Accordion type="single" collapsible defaultValue="item-1">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="text-xl font-semibold">Kaise Karein (How to Perform)</AccordionTrigger>
                                <AccordionContent className="space-y-4 pt-2">
                                    {wuduSteps.map((step, index) => (
                                        <div key={index} className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">{index + 1}</div>
                                            <div className="flex-grow">
                                                <h3 className="font-semibold">{step.title}</h3>
                                                <p className="text-muted-foreground text-sm">{step.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger className="text-xl font-semibold">Kyun Zaroori Hai (Why it's Important)</AccordionTrigger>
                                <AccordionContent className="pt-2 space-y-2 text-muted-foreground">
                                    <p>Wudu sirf jismaani safai nahi, balki ek roohani amal hai. Namaz aur Quran ki tilawat jaisi ahem ibadaton ke liye yeh ek shart hai. Prophet Muhammad (ﷺ) ne farmaya ke Wudu gunahon ko dho deta hai. Yeh hamein Allah ke saamne khade hone ke liye tayyar karta hai.</p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger className="text-xl font-semibold">Kin Cheezon se Toot Jata Hai (What Breaks It)</AccordionTrigger>
                                <AccordionContent className="pt-2">
                                    <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                                        {wuduBreakers.map((breaker, index) => (
                                            <li key={index}>{breaker}</li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger className="text-xl font-semibold">Na Karne ka Hukm (Consequences)</AccordionTrigger>
                                <AccordionContent className="pt-2 space-y-2 text-muted-foreground">
                                    <p>Baghair Wudu ke jaan boojh kar Namaz padhna jaiz nahi aur aisi Namaz qubool nahi hoti. Prophet Muhammad (ﷺ) ne farmaya: "Allah us shakhs ki Namaz qubool nahi karta jiska Wudu toot gaya ho, jab tak ke woh dobara Wudu na kar le." (Bukhari). Isi tarah, baghair Wudu ke Quran (Mushaf) ko chhoona bhi mana hai. Agar Wudu toot jaaye toh dobara karna zaroori hai taake hum ibadat ke liye paak ho sakein.</p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </TabsContent>

                    <TabsContent value="ghusl" className="mt-4">
                         <Accordion type="single" collapsible defaultValue="item-1">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="text-xl font-semibold">Kaise Karein (How to Perform)</AccordionTrigger>
                                <AccordionContent className="space-y-4 pt-2">
                                     {ghuslSteps.map((step, index) => (
                                        <div key={index} className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">{index + 1}</div>
                                            <div className="flex-grow">
                                                <h3 className="font-semibold">{step.title}</h3>
                                                <p className="text-muted-foreground text-sm">{step.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger className="text-xl font-semibold">Kyun Zaroori Hai (Why it's Important)</AccordionTrigger>
                                <AccordionContent className="pt-2 space-y-2 text-muted-foreground">
                                    <p>Ghusl, yaani mukammal jismaani paaki, kuch khaas haalaton mein farz ho jaata hai (jaise Jima ke baad ya Haiz ke baad). Yeh jism aur rooh, dono ko paak karta hai, taake ek Musalman apni ibadat ko saaf-suthre aur paakiza tareeqe se anjaam de sake. Yeh Allah ke hukm ki ita'at hai.</p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger className="text-xl font-semibold">Kab Farz Hota Hai (When it's Obligatory)</AccordionTrigger>
                                <AccordionContent className="pt-2">
                                    <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                                        {ghuslBreakers.map((breaker, index) => (
                                            <li key={index}>{breaker}</li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger className="text-xl font-semibold">Na Karne ka Hukm (Consequences)</AccordionTrigger>
                                <AccordionContent className="pt-2 space-y-2 text-muted-foreground">
                                    <p>Jab Ghusl farz ho jaaye, toh usko bina kisi shar'ai wajah ke takheer (delay) karna gunah hai. Is haalat mein (jise 'Janabat' kehte hain), ek shakhs Namaz nahi padh sakta, Quran (Mushaf) ko nahi chhoo sakta, aur masjid mein nahi thehar sakta. Farishte us ghar mein dakhil nahi hote jismein junubi (jis par ghusl farz ho) shakhs ho. Isliye, jald se jald Ghusl karke paaki haasil karna behad zaroori hai.</p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    </section>
  );
}
