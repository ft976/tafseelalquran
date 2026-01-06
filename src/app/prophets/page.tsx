
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BookOpenCheck } from 'lucide-react';
import { BackButton } from '@/components/back-button';

const prophetsHistory = [
    {
        title: "Adam (AS) – The First Human & Prophet",
        period: "Beginning of Humanity",
        points: [
            "<b>Creation & Knowledge:</b> Islamic tradition teaches that humanity's story begins with Adam (AS), created by Allah from clay (salsal) and infused with the divine spirit (ruh). He was taught the names of all things, granting him a station of knowledge above the angels, who were then commanded to prostrate to him.",
            "<b>The Test in Paradise:</b> He and his wife, Hawwa (Eve), resided in Jannah (Paradise). They were given freedom to enjoy its bounties but were forbidden from approaching one specific tree. Iblis (Satan), out of arrogance and envy, deceived them through whispers, causing them to eat from the tree.",
            "<b>Repentance & Descent:</b> Upon realizing their mistake, they were filled with remorse and uttered the prayer of repentance taught to them by Allah: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.' (Quran 7:23). Their repentance was accepted, and they were sent to Earth as Allah's first vicegerents (Khalifa), tasked with establishing the worship of the One God and beginning humanity's earthly journey.",
            "<b>Legacy as First Prophet:</b> As the first prophet, Adam (AS) received direct guidance from Allah and taught the core message of Tawhid (monotheism) to his children, laying the foundation for all subsequent prophethood."
        ],
    },
    {
        title: "Nuh (AS) – Noah",
        period: "c. 950 Years of Preaching",
        points: [
            "<b>The Rise of Idolatry:</b> Generations after Adam, humanity deviated from Tawhid. People began making statues of their righteous ancestors (like Wadd, Suwa', Yaghuth) to remember them, but eventually, Satan misled them into worshipping the statues themselves. This was the first instance of widespread shirk (polytheism).",
            "<b>The Long Call:</b> Allah sent Prophet Nuh (AS) to call his people back to the worship of the One God. For 950 years, he preached tirelessly day and night, in public and in private, but only a small handful of people, mostly from the poor and weak, accepted his message. The elite mocked him, calling him a liar.",
            "<b>The Ark and the Flood:</b> After centuries of rejection, Nuh (AS) prayed for the destruction of the disbelievers. Allah commanded him to build a massive Ark, a task he undertook while being relentlessly ridiculed by the chieftains. When the command of Allah came, a great flood commenced—water gushed from the earth and poured from the sky. Nuh (AS), the believers, and a pair of every animal boarded the Ark and were saved.",
            "<b>The Final Lesson:</b> The flood waters consumed everything, including Nuh's own son who refused to board, thinking a mountain would save him. This was a powerful lesson that kinship is meaningless without faith. After the flood, the Ark came to rest on Mount Judi, and a new chapter of humanity began."
        ]
    },
    {
        title: "Ibrahim (AS) – Abraham, The Friend of Allah",
        period: "c. 1800 BCE",
        points: [
            "<b>Search for Truth:</b> Born amidst the idol-worshipping civilization of Mesopotamia, Ibrahim (AS) used his intellect to question the deities of his people. He observed the celestial bodies—a star, the moon, and the sun—but realized that anything that sets and disappears cannot be the true Lord. He concluded, 'I have turned my face towards He who created the heavens and the earth.' (Quran 6:79).",
            "<b>Confronting Idolatry:</b> In a bold act, he entered his people's temple, smashed all the smaller idols, and hung the axe on the neck of the largest one. When confronted, he challenged them to ask the largest idol who did it, brilliantly exposing the powerlessness of their gods.",
            "<b>The Trial of Fire:</b> Enraged, the king, Nimrod, ordered Ibrahim (AS) to be thrown into a massive fire. But by Allah's command, the fire became 'coolness and safety' for him, and he emerged unharmed, a stunning miracle for all to witness.",
            "<b>The Ultimate Sacrifice:</b> Years later, after being blessed with a son, Isma'il, in his old age, Ibrahim (AS) saw a recurring dream that he was sacrificing him. Recognizing it as a command from Allah, he prepared to fulfill it, and his son willingly submitted. Just as he was about to make the sacrifice, Allah ransomed Isma'il with a great ram. This ultimate test of submission is commemorated every year by Muslims in the festival of Eid al-Adha.",
            "<b>Rebuilding the Kaaba:</b> With his son Isma'il, he rebuilt the foundations of the Kaaba in Mecca, establishing it as a permanent center for the worship of the One God, and prayed for a prophet to be raised from among their descendants."
        ]
    },
    {
        title: "Musa (AS) – Moses, Who Spoke to Allah",
        period: "c. 14th Century BCE",
        points: [
            "<b>A Perilous Birth:</b> Musa (AS) was born among the Children of Israel during their enslavement in Egypt. The tyrannical Pharaoh had ordered all newborn Israelite males to be killed. By divine inspiration, Musa's mother placed him in a basket and set him afloat on the River Nile, where he was discovered and adopted by the household of Pharaoh himself.",
            "<b>Call to Prophethood:</b> After fleeing Egypt, he returned years later. In the sacred valley of Tuwa, near Mount Sinai, Allah spoke to him directly from a burning bush, commissioning him as a prophet and giving him two great miracles: a staff that turned into a serpent and a hand that shone with a brilliant white light.",
            "<b>Confrontation with Pharaoh:</b> Along with his brother Harun (Aaron), Musa confronted Pharaoh, demanding that he worship the One God and free the Children of Israel. Pharaoh arrogantly refused and challenged Musa to a contest against his best magicians. When Musa's staff devoured the magicians' illusions, the magicians themselves fell in prostration, declaring their belief in the Lord of Musa and Harun.",
            "<b>The Exodus:</b> After a series of plagues were sent upon Egypt, Musa led his people out. They were pursued by Pharaoh's army to the edge of the Red Sea. By Allah's command, Musa struck the sea with his staff, parting it to create a dry path. The Israelites crossed safely, but when Pharaoh and his army followed, the waters closed in on them, and they were drowned. Allah preserved Pharaoh's body as a sign for later generations."
        ]
    },
    {
        title: "Isa (AS) – Jesus, The Word of God",
        period: "c. 1st Century CE",
        points: [
            "<b>The Miraculous Birth:</b> His story begins with his mother, Maryam (Mary), a woman of unparalleled piety. The Angel Jibra'il appeared to her and announced that she would bear a son by Allah's command, despite never having been touched by a man. This virgin birth was a sign of Allah's absolute power.",
            "<b>Speaking from the Cradle:</b> When Maryam returned to her people with the infant Isa, they accused her of a terrible sin. To defend his mother's honor, the infant Isa spoke from the cradle, declaring, 'Indeed, I am a servant of Allah. He has given me the scripture and made me a prophet.' (Quran 19:30).",
            "<b>His Mission & Miracles:</b> Isa's mission was to confirm the Torah that came before him and to call the Children of Israel back to the pure worship of God. By Allah's permission, he performed many miracles: he healed the blind and the leper, breathed life into clay birds, and even raised the dead. He was given the Injeel (Gospel) as his scripture.",
            "<b>The Plot and the Ascension:</b> The religious authorities of his time rejected his message and plotted to crucify him. However, the Quran states definitively that they did not kill him, nor did they crucify him, but it was made to appear so to them. Instead, Allah raised Isa (AS) up to Himself, alive. Islamic tradition holds that he will return to Earth before the Day of Judgment."
        ]
    }
];

export default function HistoryPage() {
  return (
    <div className="space-y-8">
        <BackButton />
        <Card className="shadow-lg">
            <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
                    <BookOpenCheck className="h-10 w-10" />
                    Stories of the Prophets
                </CardTitle>
                <CardDescription className="text-lg">
                    Learning from the lives of Allah's chosen messengers.
                </CardDescription>
            </CardHeader>
        </Card>
        
        <Card>
            <CardContent className="p-0">
                <Accordion type="single" collapsible className="w-full">
                    {prophetsHistory.map((section, index) => (
                        <AccordionItem value={`item-${index}`} key={index} className="px-6">
                            <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6 text-left">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1">
                                    <span className="text-primary font-bold font-headline">{section.title}</span>
                                    <span className="text-sm font-medium text-muted-foreground">{section.period}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-6">
                                <ul className="space-y-3 list-disc pl-5 text-muted-foreground leading-relaxed">
                                    {section.points.map((point, pIndex) => (
                                        <li key={pIndex} dangerouslySetInnerHTML={{ __html: point }} />
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}

    