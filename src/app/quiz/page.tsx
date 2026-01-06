
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FlaskConical } from 'lucide-react';
import { QuizClient } from './quiz-client';
import { quizTopics } from '@/lib/quiz-data';
import { BackButton } from '@/components/back-button';

export default function QuizPage() {
  return (
    <div className="space-y-8">
      <BackButton />
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
            <FlaskConical className="h-10 w-10" />
            Test Your Knowledge
          </CardTitle>
          <CardDescription className="text-lg">
            Challenge yourself with an AI-generated Islamic quiz.
          </CardDescription>
        </CardHeader>
      </Card>

      <QuizClient topics={quizTopics} />
    </div>
  );
}
