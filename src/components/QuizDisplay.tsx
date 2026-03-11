"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, XCircle, Trophy, ArrowLeft } from 'lucide-react';
import { GenerateQuizOutput } from '@/ai/flows/generate-quiz-flow';

interface QuizDisplayProps {
  quiz: GenerateQuizOutput;
  onBack: () => void;
}

export function QuizDisplay({ quiz, onBack }: QuizDisplayProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.questions[currentStep];

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentStep < quiz.questions.length - 1) {
      setCurrentStep(s => s + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <Card className="text-center p-8 space-y-6 animate-in zoom-in-95 duration-500">
        <div className="flex justify-center">
          <div className="bg-amber-100 p-6 rounded-full">
            <Trophy className="h-16 w-16 text-amber-500" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold">Quiz Complete!</h2>
          <p className="text-xl text-muted-foreground">
            You scored <span className="font-bold text-primary">{score}</span> out of <span className="font-bold">{quiz.questions.length}</span>
          </p>
        </div>
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={onBack}>Back to Solution</Button>
          <Button onClick={() => window.location.reload()}>Try New Topic</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="shadow-xl border-t-4 border-t-accent">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl">{quiz.title}</CardTitle>
          <p className="text-sm text-muted-foreground">Question {currentStep + 1} of {quiz.questions.length}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Exit
        </Button>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <h3 className="text-lg font-semibold leading-tight">{currentQuestion.question}</h3>
        
        <RadioGroup 
          value={selectedOption?.toString()} 
          onValueChange={(v) => !isAnswered && setSelectedOption(parseInt(v))}
          className="space-y-3"
        >
          {currentQuestion.options.map((option, idx) => {
            const isCorrect = idx === currentQuestion.correctIndex;
            const isSelected = idx === selectedOption;
            
            let itemClass = "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ";
            if (isAnswered) {
              if (isCorrect) itemClass += "bg-green-50 border-green-500 text-green-900";
              else if (isSelected) itemClass += "bg-red-50 border-red-500 text-red-900";
              else itemClass += "border-muted opacity-60";
            } else {
              itemClass += isSelected ? "border-accent bg-accent/5" : "border-muted hover:border-accent/30";
            }

            return (
              <Label key={idx} className={itemClass}>
                <RadioGroupItem value={idx.toString()} id={`option-${idx}`} className="sr-only" />
                <span className="flex-1 text-sm font-medium">{option}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                {isAnswered && !isCorrect && isSelected && <XCircle className="h-5 w-5 text-red-600" />}
              </Label>
            );
          })}
        </RadioGroup>

        {isAnswered && (
          <div className="p-4 bg-muted/40 rounded-lg border text-sm animate-in slide-in-from-bottom-2">
            <p className="font-bold text-xs uppercase tracking-wider mb-1 text-muted-foreground">Explanation</p>
            {currentQuestion.explanation}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0">
        {!isAnswered ? (
          <Button 
            className="w-full h-12 text-base font-bold bg-accent hover:bg-accent/90" 
            disabled={selectedOption === null}
            onClick={handleCheckAnswer}
          >
            Check Answer
          </Button>
        ) : (
          <Button 
            className="w-full h-12 text-base font-bold" 
            onClick={handleNext}
          >
            {currentStep < quiz.questions.length - 1 ? 'Next Question' : 'See Results'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}