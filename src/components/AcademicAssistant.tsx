"use client";

import { useState } from 'react';
import { requestProblemClarification, type RequestProblemClarificationOutput } from '@/ai/flows/request-problem-clarification-flow';
import { solveAcademicProblem } from '@/ai/flows/solve-academic-problem-flow';
import { generateQuiz, type GenerateQuizOutput } from '@/ai/flows/generate-quiz-flow';
import { generateRoadmap, type GenerateRoadmapOutput } from '@/ai/flows/generate-roadmap-flow';
import { ProblemInput } from './ProblemInput';
import { SolutionDisplay } from './SolutionDisplay';
import { ClarificationDialog } from './ClarificationDialog';
import { QuizDisplay } from './QuizDisplay';
import { RoadmapDisplay } from './RoadmapDisplay';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Brain, Map } from 'lucide-react';

type State = 'idle' | 'clarifying' | 'solving' | 'done' | 'quiz' | 'roadmap' | 'loading_feature';

export function AcademicAssistant() {
  const [state, setState] = useState<State>('idle');
  const [problemDescription, setProblemDescription] = useState('');
  const [solution, setSolution] = useState<string | null>(null);
  const [clarificationData, setClarificationData] = useState<RequestProblemClarificationOutput | null>(null);
  const [quizData, setQuizData] = useState<GenerateQuizOutput | null>(null);
  const [roadmapData, setRoadmapData] = useState<GenerateRoadmapOutput | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('Analyzing your problem...');
  const { toast } = useToast();

  const handleStartSolving = async (description: string) => {
    setProblemDescription(description);
    setLoadingMessage('Analyzing your problem...');
    setState('solving');

    try {
      const clarification = await requestProblemClarification({ problemDescription: description });
      
      if (!clarification.isClear) {
        setClarificationData(clarification);
        setState('clarifying');
        return;
      }

      const result = await solveAcademicProblem({ problemDescription: description });
      setSolution(result.solution);
      setState('done');
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to process your request. Please try again.',
      });
      setState('idle');
    }
  };

  const handleGenerateQuiz = async () => {
    if (!solution) return;
    setLoadingMessage('Crafting a personalized quiz for you...');
    setState('loading_feature');
    try {
      const quiz = await generateQuiz({ content: solution });
      setQuizData(quiz);
      setState('quiz');
    } catch (error) {
      toast({ variant: 'destructive', title: 'Quiz Error', description: 'Could not generate quiz.' });
      setState('done');
    }
  };

  const handleGenerateRoadmap = async () => {
    setLoadingMessage('Designing your 7-day study roadmap...');
    setState('loading_feature');
    try {
      const roadmap = await generateRoadmap({ topic: problemDescription });
      setRoadmapData(roadmap);
      setState('roadmap');
    } catch (error) {
      toast({ variant: 'destructive', title: 'Roadmap Error', description: 'Could not generate roadmap.' });
      setState('done');
    }
  };

  const handleClarificationResponse = async (additionalContext: string) => {
    const updatedDescription = `${problemDescription}\n\nAdditional Clarification: ${additionalContext}`;
    setProblemDescription(updatedDescription);
    setLoadingMessage('Re-evaluating with your input...');
    setState('solving');
    setClarificationData(null);

    try {
      const result = await solveAcademicProblem({ problemDescription: updatedDescription });
      setSolution(result.solution);
      setState('done');
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate solution.' });
      setState('idle');
    }
  };

  const handleReset = () => {
    setState('idle');
    setSolution(null);
    setProblemDescription('');
    setClarificationData(null);
    setQuizData(null);
    setRoadmapData(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {state === 'idle' && (
        <div className="space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-extrabold tracking-tight sm:text-4xl">
              What are we learning today?
            </h2>
            <p className="text-lg text-muted-foreground">
              Describe your problem, question, or concept you're struggling with. 
              Academia Mentor will guide you through the solution step-by-step.
            </p>
          </div>
          <ProblemInput onSolve={handleStartSolving} />
        </div>
      )}

      {(state === 'solving' || state === 'loading_feature') && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <div className="text-center">
            <h3 className="text-xl font-semibold">{loadingMessage}</h3>
            <p className="text-muted-foreground">Our AI mentor is working on high-quality materials.</p>
          </div>
        </div>
      )}

      {state === 'clarifying' && clarificationData && (
        <ClarificationDialog 
          questions={clarificationData.clarifyingQuestions} 
          onRespond={handleClarificationResponse}
          onCancel={handleReset}
        />
      )}

      {state === 'done' && solution && (
        <SolutionDisplay 
          solution={solution} 
          problem={problemDescription} 
          onReset={handleReset}
          onGenerateQuiz={handleGenerateQuiz}
          onGenerateRoadmap={handleGenerateRoadmap}
        />
      )}

      {state === 'quiz' && quizData && (
        <QuizDisplay quiz={quizData} onBack={() => setState('done')} />
      )}

      {state === 'roadmap' && roadmapData && (
        <RoadmapDisplay roadmap={roadmapData} onBack={() => setState('done')} />
      )}
    </div>
  );
}