
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { BackButton } from '@/components/back-button';
import { Users, AlertTriangle, BookCheck, ShieldAlert } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const groups = [
  {
    name: 'Sunni Muslims',
    description: 'The largest group, comprising about 85-90% of Muslims worldwide. They follow the Quran and the Sunnah (teachings of the Prophet Muhammad) and adhere to one of the four main schools of jurisprudence (Hanafi, Maliki, Shafi\'i, Hanbali).',
  },
  {
    name: 'Shia Muslims',
    description: 'The second-largest group, making up around 10-13% of Muslims. The core of their belief is the political and spiritual leadership of the Ahl al-Bayt (the family of the Prophet Muhammad), starting with Ali ibn Abi Talib as the rightful successor.',
  },
  {
    name: 'Ibadi Muslims',
    description: 'A small minority, primarily found in Oman. Ibadi Islam is distinct from both Sunni and Shia schools, known for its moderate and early-formed theological principles.',
  },
  {
    name: 'Ahmadiyya Muslims',
    description: 'A later movement founded in the 19th century. While they identify as Muslims, their beliefs regarding the finality of prophethood are not accepted by the majority of mainstream Islamic scholars.',
  },
  {
    name: 'Sufi Muslims',
    description: 'Sufism is not a separate sect but rather the mystical dimension of Islam, focusing on spirituality, purification of the soul, and the direct experience of God. Sufis can be found within both Sunni and Shia communities.',
  },
];

const majorSins = [
  "Associating partners with Allah (Shirk)",
  "Murder of an innocent soul",
  "Practicing magic or sorcery",
  "Consuming interest (Riba)",
  "Wrongfully consuming the property of an orphan",
  "Fleeing from the battlefield",
  "Slandering chaste, believing women",
  "Theft and Adultery",
  "Lying and bearing false witness",
  "Neglecting obligatory duties like prayer (Salah) and fasting (Sawm)"
];

export default function IslamicGroupsPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
            <BookCheck className="h-10 w-10" />
            Islamic Groups & The Concept of Sin
          </CardTitle>
          <CardDescription className="text-lg">
            An overview of major groups and the meaning of 'Gunah' (Sin) in Islam.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="text-primary" />
            Major Groups and Schools of Thought
          </CardTitle>
          <CardDescription>
            Islam, like other major religions, has different sects and schools of thought, though all share the core belief in Allah and the Prophet Muhammad (ﷺ). This is a descriptive overview, not an endorsement of sectarianism.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {groups.map((group, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  {group.name}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {group.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert />
            The Islamic View on Sectarianism (Firqa-parasti)
          </CardTitle>
          <CardDescription>Why does the Quran warn so strongly against dividing the religion into sects?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
            <p>While different schools of thought (madhahib) exist for interpreting law, Islam strongly condemns sectarianism (dividing into rival groups or firqe). The Quran commands unity and warns against division:</p>
            <ul className="list-disc pl-5 mt-4 space-y-3">
                <li><strong>Divine Warning:</strong> The Quran warns that those who divide their religion into sects face severe consequences, and the Prophet Muhammad (ﷺ) has no part with them (Quran 6:159).</li>
                <li><strong>Deviation from Purity:</strong> Sectarianism is seen as a deviation from pure Islam. It can lead to group pride and hatred against other Muslims, causing social discord and destroying the brotherhood of Islam.</li>
                <li><strong>A Form of Shirk:</strong> It can shift a person's primary loyalty from Allah alone to a human-made group label or leader. This risks associating partners with Allah (shirk).</li>
                <li><strong>Call to Unity:</strong> Islam's ultimate call is for unity. Allah commands believers to hold fast to the “rope of Allah” (the Quran and Sunnah) all together and not be divided (Quran 3:103).</li>
                <li><strong>True Identity:</strong> The only identity sanctioned by the Quran is "Muslim"—one who submits to God. All other sectarian names hold no weight on the Day of Judgment.</li>
            </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="text-primary" />
            The Concept of Sin (Gunah)
          </CardTitle>
          <CardDescription>
            Why certain actions are considered sinful in Islam.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="font-semibold text-xl font-headline text-primary/90">Why is an act considered a sin?</h3>
                <p className="text-muted-foreground mt-2">
                    In Islam, a sin (Gunah) is any act that violates the commandments of Allah or goes against the guidance of the Prophet Muhammad (ﷺ). Such actions are considered harmful to a person's spiritual well-being, damage their relationship with Allah, and often cause harm to society. Avoiding sin is essential for maintaining faith (Iman) and hoping to attain Allah’s mercy and forgiveness in the Hereafter.
                </p>
            </div>
            
            <Separator />
            
            <div>
                <h3 className="font-semibold text-xl font-headline text-primary/90">Examples of Major Sins</h3>
                <p className="text-muted-foreground mt-2">
                    While all sins are serious, Islamic tradition distinguishes between minor and major sins. Major sins are those for which a specific punishment has been mentioned in this life or the next. They require sincere repentance (Tawbah) to be forgiven. Some examples include:
                </p>
                <ul className="list-disc pl-5 mt-4 space-y-2 text-muted-foreground">
                    {majorSins.map((sin, index) => (
                        <li key={index}>{sin}</li>
                    ))}
                </ul>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
