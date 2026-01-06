
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BookOpenCheck, Calendar, ChevronsRight, Feather, Star } from 'lucide-react';
import { BackButton } from '@/components/back-button';

const historySections = [
    {
        title: "The Prophetic Lineage Before Muhammad (ﷺ)",
        icon: Star,
        points: [
            {
                title: "Adam (AS): The First Man & Prophet",
                content: "Islamic tradition teaches that humanity's story begins with Adam (AS), created by Allah from clay. He was not only the first man but also the first prophet, endowed with knowledge of all things. He and his wife, Hawwa (Eve), resided in Jannah (Paradise) until they were misled by Iblis (Satan) into eating from the forbidden tree. After their sincere repentance was accepted, they were sent to Earth as Allah's first vicegerents (khalifa), tasked with establishing the worship of the One God and beginning humanity's earthly journey.",
            },
            {
                title: "A Succession of Prophets (Anbiya)",
                content: "After Adam, Allah sent a long and continuous chain of prophets to every nation, calling them back to the pure monotheistic message (Tawhid). Key figures in this sacred lineage include:\n• **Nuh (Noah):** Who preached for 950 years against idol worship and, by Allah's command, built the Ark that saved the believers from the Great Flood.\n• **Ibrahim (Abraham):** Known as 'Khalil-ullah' (the Friend of Allah), he smashed idols, survived being thrown into a fire, and rebuilt the Kaaba in Mecca with his son Isma'il, establishing it as a center for monotheistic worship.\n• **Musa (Moses):** Who received the Torah (Tawrat), confronted the tyrannical Pharaoh of Egypt, and liberated the Children of Israel.\n• **Dawud (David) & Sulaiman (Solomon):** Prophets who were also just and powerful kings, known for their wisdom and devotion.\n• **Isa (Jesus):** The son of Maryam (Mary), born miraculously. He received the Gospel (Injil) and performed many miracles by Allah's permission, calling his people back to the true law. All prophets taught the same core message: to worship God alone.",
            },
        ]
    },
    {
        title: "The Era of Jahiliyyah (Age of Ignorance)",
        icon: Calendar,
        points: [
            {
                title: "Pre-Islamic Arabia (6th Century CE)",
                content: "This period, known as Jahiliyyah, was characterized by a predominantly tribal society. While they possessed certain noble Arab virtues like generosity, courage, and hospitality, their religious life had degenerated into rampant polytheism. The Kaaba, built by Ibrahim for the worship of the One God, had been filled with hundreds of idols. Social injustices were widespread, including female infanticide, ceaseless tribal warfare over minor disputes, and a general lack of a unified legal or moral code. However, even in this darkness, a few individuals known as 'Hanifs' rejected idolatry and sought the original, pure monotheistic faith of Abraham.",
            }
        ]
    },
    {
        title: "The Life of Prophet Muhammad (ﷺ): 570-632 CE",
        icon: BookOpenCheck,
        points: [
            {
                title: "From Birth to Prophethood (570-610 CE)",
                content: "Born in Mecca into the noble Quraysh tribe, Muhammad (ﷺ) was orphaned at a young age. He became known throughout his society for his impeccable character, earning the titles 'As-Sadiq' (The Truthful) and 'Al-Amin' (The Trustworthy). He worked as a merchant and married the respected businesswoman, Khadijah (RA), who would become his greatest supporter and the first to believe in his divine message. He often retreated to the Cave of Hira for solitude and to meditate on the nature of creation.",
            },
            {
                title: "The Beginning of Revelation (610-613 CE)",
                content: "At the age of 40, while in the Cave of Hira, the Angel Jibril (Gabriel) appeared with the first divine revelation: the first five verses of Surah Al-Alaq ('The Clot'). This marked the beginning of a 23-year period of prophethood. For the first three years, the call to Islam was made in secret to his closest family and friends.",
            },
            {
                title: "The Meccan Period of Persecution (613-622 CE)",
                content: "After going public with his message, the Prophet (ﷺ) and his small band of followers faced intense persecution, ridicule, and torture from the Quraysh elite, whose power was tied to the polytheistic traditions of the Kaaba. This period included a brutal 3-year economic and social boycott of his entire clan. It also included the 'Year of Sorrow' (c. 619 CE), in which he lost both his beloved wife Khadijah and his protective uncle Abu Talib. The period culminated in the miraculous Night Journey (Isra and Mi'raj), a divine consolation and honor before the next phase of his mission.",
            },
            {
                title: "The Hijrah & Establishment of Medina (622-632 CE)",
                content: "Facing an assassination plot, the Prophet (ﷺ) migrated from Mecca to the city of Yathrib (renamed Medina), an event so pivotal it marks the beginning of the Islamic Hijri calendar. In Medina, he was no longer just a preacher but a statesman. He established the first Islamic society based on the 'Constitution of Medina,' a landmark charter ensuring justice and cooperation between the diverse communities of Muslims, Jews, and other tribes. This period saw major defensive battles (Badr, Uhud, The Trench), the strategic Treaty of Hudaybiyyah, and culminated in the bloodless Conquest of Mecca in 630 CE. He performed his Farewell Pilgrimage in 632 CE, delivering a final, universal sermon on human rights, justice, and religious duties, before passing away in Medina.",
            },
        ]
    },
    {
        title: "The Revelation & Compilation of the Qur'an",
        icon: Feather,
        points: [
            {
                title: "The Nature of Revelation",
                content: "The Quran was revealed to Prophet Muhammad (ﷺ) piecemeal over 23 years, not as a single book. Verses were often revealed in response to specific events, questions, or challenges facing the nascent Muslim community ('Asbab al-Nuzul'). The Meccan verses generally focus on core beliefs (Tawhid, Resurrection), while the Medinan verses address laws, social regulations, and community affairs.",
            },
            {
                title: "Compilation During the Prophet's Lifetime",
                content: "As verses were revealed, the Prophet (ﷺ) would dictate them to his designated scribes. These were written on various available materials like palm fronds, stones, leather, and shoulder blades of camels. Crucially, hundreds of companions, known as 'Huffaz,' memorized the verses by heart. The Prophet (ﷺ) himself supervised the arrangement of verses within each Surah, but the Quran did not yet exist in a single bound volume.",
            },
            {
                title: "Standardization Under Caliph Uthman (RA)",
                content: "After the Prophet's death, during the Caliphate of Abu Bakr (RA), many of the Huffaz were martyred in the Battle of Yamama. This prompted Umar (RA) to suggest compiling all the written fragments and memorized portions into a single volume (Mushaf), a task led by the chief scribe, Zayd ibn Thabit. Later, during the Caliphate of Uthman (RA), as the empire expanded and dialectal variations in recitation began to cause confusion, Uthman commissioned a committee, again led by Zayd, to prepare a master copy based on the Qurayshi dialect in which the Quran was revealed. Several copies of this 'Uthmani Codex' were made and sent to the major centers of the Islamic empire, ensuring a single, unified text that remains unchanged to this day.",
            }
        ]
    },
    {
        title: "The Golden Age & Its Legacy (8th-14th Centuries)",
        icon: ChevronsRight,
        points: [
            {
                title: "The Abbasid Caliphate & The House of Wisdom",
                content: "Following the Umayyads, the Abbasid Caliphate (750-1258 CE) shifted the capital to Baghdad, which they transformed into the world's leading center for science, philosophy, medicine, and art. The Caliphs, most notably Harun al-Rashid and his son al-Ma'mun, established the 'Bayt al-Hikmah' (House of Wisdom), an unparalleled library and translation institute. Here, classical works from Greek, Persian, and Indian civilizations were translated into Arabic, preserving them for history and providing the fuel for a new age of discovery.",
            },
            {
                title: "Scientific and Intellectual Achievements",
                content: "Muslim scholars did not just preserve ancient knowledge; they built upon it with remarkable innovation. **Al-Khwarizmi** pioneered algebra (from his book 'Al-Jabr') and algorithms. **Ibn Sina (Avicenna)'s** 'The Canon of Medicine' became a standard medical textbook in Europe for centuries. **Ibn al-Haytham** is credited with developing the scientific method through his groundbreaking work in optics. **Jabir ibn Hayyan** laid the foundations of modern chemistry. Philosophers like **Al-Kindi**, **Al-Farabi**, and **Ibn Rushd (Averroes)** synthesized Greek philosophy with Islamic theology, creating a rich and sophisticated intellectual tradition.",
            },
             {
                title: "Decline and Lasting Legacy",
                content: "The Golden Age gradually declined due to internal political fragmentation and devastating external invasions, most notably the Mongol sack of Baghdad in 1258, which destroyed the House of Wisdom. However, its legacy is immeasurable. It served as a critical bridge, preserving classical knowledge that would later fuel the European Renaissance. Innovations in the scientific method, medicine, mathematics, and the university model all have deep roots in this period, showcasing a civilization built upon the Quranic emphasis on seeking knowledge ('ilm').",
            }
        ]
    }
];

export default function HistoryPage() {
  return (
    <div className="space-y-8">
        <BackButton />
        <Card className="shadow-lg">
            <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold font-headline text-primary">
                    A Detailed History of Islam & the Qur'an
                </CardTitle>
                <CardDescription className="text-lg">
                    From Prophet Adam (AS) to the Golden Age
                </CardDescription>
            </CardHeader>
        </Card>
        
        <Card>
            <CardContent className="p-0">
                <Accordion type="single" collapsible defaultValue='item-0' className="w-full">
                    {historySections.map((section, index) => (
                        <AccordionItem value={`item-${index}`} key={index} className="border-b last:border-b-0">
                            <AccordionTrigger className="p-6 hover:no-underline text-left">
                                <div className="flex items-center gap-4">
                                    <section.icon className="h-8 w-8 text-primary flex-shrink-0" />
                                    <h2 className="text-2xl font-bold font-headline">{section.title}</h2>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6 space-y-6 bg-muted/20">
                                {section.points.map((point, pIndex) => (
                                    <div key={pIndex}>
                                        <h3 className="font-semibold text-xl font-headline text-primary/90">{point.title}</h3>
                                        <p className="text-muted-foreground mt-2 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: point.content }} />
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}
