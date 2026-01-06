
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { getOfflineQuiz } from '@/lib/offline-quiz-data';
import { type GenerateQuizOutput } from '@/lib/offline-quiz-data';
import { Loader2, PartyPopper, Repeat, BrainCircuit, X, Check, Minus, Plus } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type QuizState = 'config' | 'loading' | 'active' | 'results';
type QuizTopic = { value: string; label: string };
type Question = GenerateQuizOutput['questions'][0];

// Fisher-Yates shuffle algorithm to shuffle options
function shuffleOptions<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function QuizClient({ topics }: { topics: QuizTopic[] }) {
  const [quizState, setQuizState] = useState<QuizState>('config');
  const [level, setLevel] = useState(50);
  const [topic, setTopic] = useState(topics[0].value);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState<boolean[]>([]);

  const startQuiz = async () => {
    setQuizState('loading');

    // Simulate a short delay for a better user experience
    await new Promise(resolve => setTimeout(resolve, 300));

    try {
      const quizData = getOfflineQuiz(topic, level);

      if (!quizData || !quizData.questions || quizData.questions.length === 0) {
        throw new Error("Offline quiz could not be loaded for the selected criteria.");
      }

      // Shuffle only the options for each question
      const questionsWithShuffledOptions = quizData.questions.map(question => ({
        ...question,
        options: shuffleOptions(question.options),
      }));

      setQuestions(questionsWithShuffledOptions);
      setSelectedAnswers(new Array(questionsWithShuffledOptions.length).fill(null));
      setShowExplanation(new Array(questionsWithShuffledOptions.length).fill(false));
      setCurrentQuestionIndex(0);
      setScore(0);
      setQuizState('active');
    } catch (error) {
      console.error('Failed to load quiz:', error);
      alert('Could not load the quiz. Please try a different topic or level.');
      setQuizState('config');
    }
  };

  const handleAnswerSelect = (option: string) => {
    if (selectedAnswers[currentQuestionIndex] !== null) return;

    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[currentQuestionIndex] = option;
    setSelectedAnswers(newSelectedAnswers);

    const newShowExplanation = [...showExplanation];
    newShowExplanation[currentQuestionIndex] = true;
    setShowExplanation(newShowExplanation);

    if (option === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizState('results');
    }
  };

  const resetQuiz = () => {
    setQuizState('config');
    setLevel(50);
    setTopic(topics[0].value);
  };

  if (quizState === 'loading') {
    return (
      <Card className="text-center p-8">
        <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Preparing your personalized quiz...</p>
      </Card>
    );
  }

  if (quizState === 'results') {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <Card>
        <CardHeader className="text-center">
          <PartyPopper className="h-12 w-12 mx-auto text-primary" />
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-xl">
            You scored
          </p>
          <p className="text-6xl font-bold my-2 text-primary">{score} / {questions.length}</p>
          <p className="text-2xl font-semibold">({percentage}%)</p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={resetQuiz}>
            <Repeat className="mr-2 h-4 w-4" />
            Take Another Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (quizState === 'active' && questions.length > 0) {
    const question = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    return (
      <Card>
        <CardHeader>
          <Progress value={progress} className="w-full" />
          <CardTitle className="pt-4 text-center text-xl md:text-2xl">
            Question {currentQuestionIndex + 1} of {questions.length}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="font-semibold text-lg text-center leading-relaxed">{question.question}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswers[currentQuestionIndex] === option;
              const isCorrect = option === question.correctAnswer;
              const hasAnswered = selectedAnswers[currentQuestionIndex] !== null;

              return (
                <Button
                  key={index}
                  variant="outline"
                  className={cn(
                    "h-auto py-3 justify-start text-left whitespace-normal transition-all duration-300",
                    hasAnswered && isCorrect && "bg-green-500/20 border-green-500 hover:bg-green-500/30 text-foreground shadow-lg shadow-green-500/10",
                    hasAnswered && isSelected && !isCorrect && "bg-red-500/20 border-red-500 hover:bg-red-500/30 text-foreground shadow-lg shadow-red-500/10",
                    !hasAnswered && "hover:bg-primary/10 hover:border-primary"
                  )}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={hasAnswered}
                >
                  {hasAnswered && isCorrect && <Check className="mr-2 flex-shrink-0 text-green-500" />}
                  {hasAnswered && isSelected && !isCorrect && <X className="mr-2 flex-shrink-0 text-red-500" />}
                  {!hasAnswered && <span className="mr-2 h-4 w-4"></span>}
                  {option}
                </Button>
              );
            })}
          </div>
          {showExplanation[currentQuestionIndex] && (
            <Card className="bg-muted/50 p-4 border-primary/20 animate-in fade-in-50 duration-500">
              <p><strong>Explanation:</strong> {question.explanation}</p>
            </Card>
          )}
        </CardContent>
        <CardFooter className="justify-end">
          <Button onClick={nextQuestion} disabled={selectedAnswers[currentQuestionIndex] === null}>
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customize Your Quiz</CardTitle>
        <CardDescription>Select a topic and difficulty to start.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <Label htmlFor="topic-select">Select a Topic</Label>
          <Select value={topic} onValueChange={setTopic}>
            <SelectTrigger id="topic-select" className="h-12 text-base">
              <SelectValue placeholder="Select a topic" />
            </SelectTrigger>
            <SelectContent>
              {topics.map((t) => (
                <SelectItem key={t.value} value={t.value} className="text-base">
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label htmlFor="level-slider">
            Difficulty Level: {level <= 40 ? 'Easy' : level <= 80 ? 'Medium' : 'Expert'}
          </Label>
          <div className='flex items-center gap-4'>
            <span className='text-sm text-muted-foreground flex-shrink-0'>Beginner</span>
            <Slider
              id="level-slider"
              min={1}
              max={100}
              step={1}
              value={[level]}
              onValueChange={(value) => setLevel(value[0])}
            />
            <span className='text-sm text-muted-foreground flex-shrink-0'>Scholar</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={startQuiz} size="lg" className="w-full">
          <BrainCircuit className="mr-2 h-5 w-5" />
          Start Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}
