"use client";

import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Copy, RefreshCcw, Sparkles, Brain, Map, Star } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface SolutionDisplayProps {
  solution: string;
  problem: string;
  onReset: () => void;
  onGenerateQuiz: () => void;
  onGenerateRoadmap: () => void;
}

export function SolutionDisplay({ solution, problem, onReset, onGenerateQuiz, onGenerateRoadmap }: SolutionDisplayProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(solution);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Copied!", description: "Solution copied to clipboard." });
    } catch (err) {
      toast({ variant: "destructive", title: "Copy failed" });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          Guided Solution
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onReset} className="gap-2">
            <RefreshCcw className="h-4 w-4" />
            New Problem
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          <Card className="border-none shadow-2xl bg-card overflow-hidden">
            <CardHeader className="bg-muted/30 border-b">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Original Query</span>
                <p className="text-sm font-medium line-clamp-2 italic">"{problem}"</p>
              </div>
            </CardHeader>
            <CardContent className="p-8 prose prose-slate max-w-none dark:prose-invert">
              <div className="whitespace-pre-wrap font-body text-base leading-relaxed text-foreground/90">
                {solution.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold mt-8 mb-4">{line.replace('# ', '')}</h1>;
                  if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-6 mb-3">{line.replace('## ', '')}</h2>;
                  if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold mt-4 mb-2">{line.replace('### ', '')}</h3>;
                  if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 mb-1 list-disc">{line.substring(2)}</li>;
                  if (line.match(/^\d+\./)) return <li key={i} className="ml-4 mb-1 list-decimal">{line.replace(/^\d+\.\s+/, '')}</li>;
                  if (line.trim() === '') return <br key={i} />;
                  return <p key={i} className="mb-4">{line}</p>;
                })}
              </div>
            </CardContent>
            <CardFooter className="bg-muted/10 border-t p-6 flex justify-between items-center">
              <p className="text-xs text-muted-foreground italic">
                Verified by Academia Mentor AI.
              </p>
              <Button variant={copied ? "secondary" : "outline"} size="sm" className="gap-2" onClick={handleCopy}>
                {copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy Text</>}
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-1">Study Tools</h3>
            
            <Button 
              onClick={onGenerateQuiz}
              className="w-full justify-start h-auto py-4 px-4 bg-accent/10 hover:bg-accent/20 border border-accent/20 text-foreground group"
            >
              <div className="flex gap-3 items-center">
                <div className="bg-accent p-2 rounded-lg text-accent-foreground group-hover:scale-110 transition-transform">
                  <Brain className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold flex items-center gap-2">
                    Take a Quiz
                    <Badge variant="secondary" className="text-[10px] h-4 px-1 bg-amber-100 text-amber-700 border-amber-200">2 CREDITS</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">Test your knowledge</div>
                </div>
              </div>
            </Button>

            <Button 
              onClick={onGenerateRoadmap}
              className="w-full justify-start h-auto py-4 px-4 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-foreground group"
            >
              <div className="flex gap-3 items-center">
                <div className="bg-primary p-2 rounded-lg text-primary-foreground group-hover:scale-110 transition-transform">
                  <Map className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold flex items-center gap-2">
                    7-Day Roadmap
                    <Badge variant="secondary" className="text-[10px] h-4 px-1 bg-amber-100 text-amber-700 border-amber-200">5 CREDITS</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">Master this topic</div>
                </div>
              </div>
            </Button>
          </div>

          <Card className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-none shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center">
                <Star className="h-6 w-6 text-yellow-300 fill-yellow-300" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold">Premium Mentor</h4>
                <p className="text-xs text-white/80">Get unlimited credits and 1-on-1 tutoring sessions.</p>
              </div>
              <Button variant="secondary" className="w-full text-indigo-700 font-bold">
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}