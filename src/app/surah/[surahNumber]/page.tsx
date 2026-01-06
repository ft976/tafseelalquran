import { notFound } from 'next/navigation';
import { quranService } from '@/lib/quran-service';
import { SurahPageClient } from './surah-page-client';
import type { Ayah, SurahInfo } from '@/lib/types';
import { getPreWrittenAyahExplanation } from '@/lib/ayah-explanations';

export default async function SurahPage({
  params,
  searchParams,
}: {
  params: Promise<{ surahNumber: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { surahNumber: surahNumberParam } = await params;
  const resolvedSearchParams = await (searchParams || Promise.resolve({}));
  const surahNumber = parseInt(surahNumberParam, 10);

  // Casting searchParams to any to avoid TS errors with dynamic keys in some environments
  const query = resolvedSearchParams as any;
  const startAyah = query?.start ? parseInt(query.start as string) : null;
  const endAyah = query?.end ? parseInt(query.end as string) : null;
  const isPartial = !!(startAyah && endAyah);

  try {
    // Fetch chapter info
    const chapterResponse = await quranService.getChapter(surahNumber);
    const chapter = chapterResponse.chapter;

    if (!chapter) {
      notFound();
    }

    // Transform chapter data to SurahInfo
    const surah: SurahInfo = {
      number: chapter.id,
      name: chapter.name_arabic,
      englishName: chapter.name_simple,
      englishNameTranslation: chapter.translated_name?.name || chapter.name_simple,
      revelationType: chapter.revelation_place === 'makkah' ? 'Meccan' : 'Medinan',
      numberOfAyahs: chapter.verses_count,
      urduName: chapter.name_arabic,
      hinglishName: chapter.name_simple,
    };

    // Fetch verses
    const versesResponse = await quranService.getVerses(surahNumber, { limit: 50 });
    const verses = versesResponse.verses || [];

    // Transform verses to Ayah format
    let ayahsToDisplay: Ayah[] = verses.map((verse: any) => ({
      surahNumber: verse.chapter_id,
      ayahNumber: verse.verse_number,
      arabicText: verse.text_uthmani,
      translation: verse.translations?.[0]?.text || 'Translation not available',
      audioUrl: undefined,
      explanation: getPreWrittenAyahExplanation(verse.chapter_id, verse.verse_number) || undefined,
      translations: {
        english: verse.translations?.[0]?.text || 'Translation not available',
        urdu: verse.translations?.[1]?.text || verse.translations?.[0]?.text || 'Translation not available',
        hinglish: getPreWrittenAyahExplanation(verse.chapter_id, verse.verse_number) || verse.translations?.[0]?.text || 'Translation not available',
      }
    }));

    if (isPartial && startAyah && endAyah) {
      ayahsToDisplay = ayahsToDisplay.filter(ayah => ayah.ayahNumber >= startAyah && ayah.ayahNumber <= endAyah);
    }

    const sortedAyahs = ayahsToDisplay.sort(
      (a, b) => a.ayahNumber - b.ayahNumber
    );

    return (
      <SurahPageClient
        surah={surah}
        initialAyahs={sortedAyahs}
        isPartial={isPartial}
      />
    );
  } catch (error) {
    console.error('Error fetching surah data:', error);
    notFound();
  }
}
