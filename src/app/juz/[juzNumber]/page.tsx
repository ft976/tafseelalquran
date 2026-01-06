import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { juz } from '@/lib/juz-data';
import { notFound } from 'next/navigation';
import { BackButton } from '@/components/back-button';

// Mapping for Arabic numerals
const arabicNumerals: { [key: number]: string } = {
  1: '١', 2: '٢', 3: '٣', 4: '٤', 5: '٥', 6: '٦', 7: '٧', 8: '٨', 9: '٩', 10: '١٠',
  11: '١١', 12: '١٢', 13: '١٣', 14: '١٤', 15: '١٥', 16: '١٦', 17: '١٧', 18: '١٨', 19: '١٩', 20: '٢٠',
  21: '٢١', 22: '٢٢', 23: '٢٣', 24: '٢٤', 25: '٢٥', 26: '٢٦', 27: '٢٧', 28: '٢٨', 29: '٢٩', 30: '٣٠'
};

export default async function JuzPage({
  params,
}: {
  params: Promise<{ juzNumber: string }>;
}) {
  const { juzNumber: juzNumberParam } = await params;
  const juzNumber = parseInt(juzNumberParam, 10);
  const currentJuz = juz.find(j => j.juzNumber === juzNumber);

  if (!currentJuz) {
    notFound();
  }

  const arabicJuzNumber = arabicNumerals[juzNumber] || juzNumber;

  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="text-center shadow-lg">
        <CardHeader className="py-12">
          <h1 className="text-4xl font-bold font-arabic text-primary" dir="rtl">
            الجزء {arabicJuzNumber}
          </h1>
          <h2 className="text-2xl font-bold font-headline text-muted-foreground">
            Juz {juzNumber}
          </h2>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What is a Juz?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            A Juz' (جزء, plural: ajzā') literally means "part" or "portion." The Quran is divided into 30 such parts of roughly equal length.
          </p>
          <p>
            This division is not based on chapters (Surahs) but on the word count, making it a practical way to manage recitation. The primary purpose is to make it easier for a reader to complete the recitation of the entire Quran in a month, typically during Ramadan, by reading one Juz' each day.
          </p>
          <p>
            While a Juz' is a tool for pacing recitation, the thematic and structural unity is found within the Surahs themselves. Therefore, a single Juz' can contain several complete Surahs or parts of longer Surahs.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Surahs in this Juz</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentJuz.surahs.map(({ surah, startAyah, endAyah }, index) => (
            <Link key={`${surah.number}-${startAyah}`} href={`/surah/${surah.number}?start=${startAyah}&end=${endAyah}`} className="block hover:scale-[1.02] transition-transform duration-200">
              <Card className="hover:border-primary transition-colors duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="font-headline">{surah.englishName}</CardTitle>
                      <CardDescription>Ayah {startAyah} - {endAyah}</CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="font-arabic text-xl font-bold text-primary">{surah.name}</p>
                      <p className="text-sm text-muted-foreground">{surah.numberOfAyahs} Ayahs</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
