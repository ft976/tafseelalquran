
'use client';

export interface GenerateQuizOutput {
  questions: {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[];
}
import { quizDataPart1 } from './quiz-data-part-1';
import { quizDataPart2 } from './quiz-data-part-2';
import { quizDataPart3 } from './quiz-data-part-3';
import { quizDataPart4 } from './quiz-data-part-4';
import { quizDataPart5 } from './quiz-data-part-5';

type QuizPool = {
  [topic: string]: {
    [difficulty: string]: GenerateQuizOutput;
  };
};

const offlineQuizPool: QuizPool = {
  quran: {
    easy: quizDataPart1.quran.find(q => q.level === 10)!.quiz,
    medium: quizDataPart1.quran.find(q => q.level === 50)!.quiz,
    hard: quizDataPart1.quran.find(q => q.level === 90)!.quiz,
  },
  seerah: {
    easy: quizDataPart2.seerah.find(q => q.level === 10)!.quiz,
    medium: quizDataPart2.seerah.find(q => q.level === 50)!.quiz,
    hard: quizDataPart2.seerah.find(q => q.level === 90)!.quiz,
  },
  pillars_of_islam: {
    easy: quizDataPart3.pillars_of_islam.find(q => q.level === 10)!.quiz,
    medium: quizDataPart3.pillars_of_islam.find(q => q.level === 50)!.quiz,
    hard: quizDataPart3.pillars_of_islam.find(q => q.level === 90)!.quiz,
  },
  prophets: {
    easy: quizDataPart4.prophets.find(q => q.level === 10)!.quiz,
    medium: quizDataPart4.prophets.find(q => q.level === 50)!.quiz,
    hard: quizDataPart4.prophets.find(q => q.level === 90)!.quiz,
  },
  sahaba: {
    easy: quizDataPart5.sahaba.find(q => q.level === 10)!.quiz,
    medium: quizDataPart5.sahaba.find(q => q.level === 50)!.quiz,
    hard: quizDataPart5.sahaba.find(q => q.level === 90)!.quiz,
  },
  islamic_history: {
    easy: quizDataPart5.islamic_history.find(q => q.level === 10)!.quiz,
    medium: quizDataPart5.islamic_history.find(q => q.level === 50)!.quiz,
    hard: quizDataPart5.islamic_history.find(q => q.level === 90)!.quiz,
  },
  general_knowledge: {
    easy: quizDataPart5.general_knowledge.find(q => q.level === 10)!.quiz,
    medium: quizDataPart5.general_knowledge.find(q => q.level === 50)!.quiz,
    hard: quizDataPart5.general_knowledge.find(q => q.level === 90)!.quiz,
  }
};

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function getOfflineQuiz(topic: string, desiredLevel: number): GenerateQuizOutput | null {
  let difficulty: 'easy' | 'medium' | 'hard';
  if (desiredLevel <= 40) {
    difficulty = 'easy';
  } else if (desiredLevel <= 80) {
    difficulty = 'medium';
  } else {
    difficulty = 'hard';
  }

  let questionPool = offlineQuizPool[topic]?.[difficulty]?.questions;

  // Fallback to general knowledge if the topic or difficulty is not found
  if (!questionPool || questionPool.length === 0) {
    questionPool = offlineQuizPool['general_knowledge'][difficulty]?.questions;
    if (!questionPool || questionPool.length === 0) return null;
  }

  // Shuffle the pool and pick 15 questions
  const shuffled = shuffleArray(questionPool);
  const selectedQuestions = shuffled.slice(0, 15);

  return { questions: selectedQuestions };
}
