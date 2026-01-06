import { z } from 'zod';

export interface Ayah {
  surahNumber: number;
  ayahNumber: number;
  arabicText: string;
  translation: string;
  audioUrl?: string;
  explanation?: string;
  translations: { 
    english: string;
    urdu: string;
    hinglish: string;
  }
}

export interface SurahInfo {
  number: number;
  name: string; // Arabic name
  englishName: string; // Transliteration
  englishNameTranslation: string; // English meaning of name
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  urduName: string;
  hinglishName: string;
}

export const TextToSpeechLanguage = z.enum(['english', 'urdu', 'hinglish']);
export type TextToSpeechLanguage = z.infer<typeof TextToSpeechLanguage>;

export const VoiceOptions = z.enum([
    'Algenib',
    'Enif',
    'Hadar',
    'Rigel',
]);
export type VoiceOption = z.infer<typeof VoiceOptions>;
