import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { StudyQuestion, StudyAnswer, StudySessionResult } from './types';
import { isAnswerCorrect, calculateCorrectCount, calculateAccuracyPercent } from './scoring';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

interface StudySessionPanelProps {
  subject: string;
  grade: string;
  topics: string[];
  questions: StudyQuestion[];
  onFinish: (result: StudySessionResult) => void;
}

export default function StudySessionPanel({
  subject,
  grade,
  topics,
  questions,
  onFinish
}: StudySessionPanelProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<StudyAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleNext = () => {
    if (selectedOption === null) return;

    const isCorrect = isAnswerCorrect(selectedOption, currentQuestion.correctAnswer);
    const newAnswer: StudyAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: selectedOption,
      isCorrect
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (isLastQuestion) {
      // Calculate final results
      const correctCount = calculateCorrectCount(updatedAnswers);
      const totalCount = updatedAnswers.length;
      const accuracyPercent = calculateAccuracyPercent(correctCount, totalCount);

      const result: StudySessionResult = {
        subject,
        grade,
        topics,
        answers: updatedAnswers,
        correctCount,
        totalCount,
        accuracyPercent
      };

      onFinish(result);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="space-y-6 py-4">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-muted-foreground">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className="font-semibold text-primary">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
              {currentQuestion.topic}
            </span>
          </div>
          <CardTitle className="text-xl leading-relaxed">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedOption?.toString()}
            onValueChange={(value) => setSelectedOption(parseInt(value))}
          >
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                    selectedOption === index
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedOption(index)}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 cursor-pointer font-normal"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleNext}
          disabled={selectedOption === null}
          size="lg"
          className="gap-2 min-w-[160px]"
        >
          {isLastQuestion ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Finish
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
