
import { explanationsPart1a } from './ayah-explanations-part-1a';
import { explanationsPart1b } from './ayah-explanations-part-1b';
import { explanationsPart2 } from './ayah-explanations-part-2';
import { explanationsPart3 } from './ayah-explanations-part-3';
import { explanationsPart4 } from './ayah-explanations-part-4';
import { explanationsPart5 } from './ayah-explanations-part-5';
import { explanationsPart6 } from './ayah-explanations-part-6';
import { explanationsPart7 } from './ayah-explanations-part-7';
import { explanationsPart8 } from './ayah-explanations-part-8';
import { explanationsPart9 } from './ayah-explanations-part-9';
import { explanationsPart10 } from './ayah-explanations-part-10';
import { explanationsPart11 } from './ayah-explanations-part-11';

const explanations: Record<number, Record<number, string>> = {
  ...explanationsPart1a,
  ...explanationsPart1b,
  ...explanationsPart2,
  ...explanationsPart3,
  ...explanationsPart4,
  ...explanationsPart5,
  ...explanationsPart6,
  ...explanationsPart7,
  ...explanationsPart8,
  ...explanationsPart9,
  ...explanationsPart10,
  ...explanationsPart11,
};

export function getPreWrittenAyahExplanation(surahNumber: number, ayahNumber: number): string | null {
  if (explanations[surahNumber] && explanations[surahNumber][ayahNumber]) {
    return explanations[surahNumber][ayahNumber];
  }
  return null;
}
