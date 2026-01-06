// Types for API responses
interface QuranCloudSurah {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
}

interface ChaptersResponse {
    chapters: Array<{
        id: number;
        name_arabic: string;
        name_simple: string;
        translated_name: { name: string };
        revelation_place: string;
        verses_count: number;
    }>;
}

interface VersesResponse {
    verses: Array<{
        id: number;
        verse_number: number;
        chapter_id: number;
        text_uthmani: string;
        translations: Array<{
            text: string;
        }>;
    }>;
    pagination: {
        per_page: number;
        current_page: number;
        next_page: number | null;
        total_pages: number;
        total_records: number;
    };
}

// Unified service for all Quran data fetching
class QuranService {
    private baseUrl = 'https://api.alquran.cloud/v1';

    // Get all chapters (Surahs)
    async getChapters(): Promise<ChaptersResponse> {
        const response = await fetch(`${this.baseUrl}/surah`);
        if (!response.ok) {
            throw new Error(`Failed to fetch chapters: ${response.status}`);
        }
        const data = await response.json();
        return {
            chapters: data.data.map((s: QuranCloudSurah) => ({
                id: s.number,
                name_arabic: s.name,
                name_simple: s.englishName,
                translated_name: { name: s.englishNameTranslation },
                revelation_place: s.revelationType.toLowerCase(),
                verses_count: s.numberOfAyahs
            }))
        };
    }

    // Get single chapter
    async getChapter(chapterId: number): Promise<any> {
        const response = await fetch(`${this.baseUrl}/surah/${chapterId}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch chapter ${chapterId}: ${response.status}`);
        }
        const data = await response.json();
        const s = data.data;
        return {
            chapter: {
                id: s.number,
                name_arabic: s.name,
                name_simple: s.englishName,
                translated_name: { name: s.englishNameTranslation },
                revelation_place: s.revelationType.toLowerCase(),
                verses_count: s.numberOfAyahs
            }
        };
    }

    // Get verses of a chapter with translation
    async getVerses(chapterId: number, options?: { page?: number; limit?: number }): Promise<VersesResponse> {
        // Al-Quran Cloud uses editions for translations
        // ar.alafasy for audio, en.sahih for english, ur.ahmedali for urdu
        const response = await fetch(`${this.baseUrl}/surah/${chapterId}/editions/quran-uthmani,en.sahih,ur.ahmedali`);
        if (!response.ok) {
            throw new Error(`Failed to fetch verses for chapter ${chapterId}: ${response.status}`);
        }
        const data = await response.json();

        const arabic = data.data[0].ayahs;
        const english = data.data[1].ayahs;
        const urdu = data.data[2].ayahs;

        const verses = arabic.map((ayah: any, index: number) => ({
            id: ayah.number,
            verse_number: ayah.numberInSurah,
            chapter_id: chapterId,
            text_uthmani: ayah.text,
            translations: [
                { text: english[index].text },
                { text: urdu[index].text }
            ]
        }));

        return {
            verses,
            pagination: {
                per_page: verses.length,
                current_page: 1,
                next_page: null,
                total_pages: 1,
                total_records: verses.length
            }
        };
    }

    // Other methods disabled or simplified as they were proxy-dependent
    async getVerse(verseKey: string): Promise<any> {
        const [surah, ayah] = verseKey.split(':');
        const response = await fetch(`${this.baseUrl}/ayah/${surah}:${ayah}/en.sahih`);
        if (!response.ok) throw new Error(`Failed to fetch verse ${verseKey}`);
        return response.json();
    }

    async search(query: string): Promise<any> {
        // Al-Quran Cloud search is limited, using a simple fallback or mock
        return { results: [] };
    }

    async getAudio(verseKey: string): Promise<any> {
        return { audio: null };
    }

    async getTafsir(verseKey: string): Promise<any> {
        return { tafsir: null };
    }
}

export const quranService = new QuranService();
