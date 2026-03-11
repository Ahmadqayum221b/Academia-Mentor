"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GenerateRoadmapOutput } from '@/ai/flows/generate-roadmap-flow';
import { Calendar, CheckCircle2, Map, ArrowLeft, Download } from 'lucide-react';

interface RoadmapDisplayProps {
  roadmap: GenerateRoadmapOutput;
  onBack: () => void;
}

export function RoadmapDisplay({ roadmap, onBack }: RoadmapDisplayProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Solution
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" /> PDF Guide
        </Button>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold">
          <Map className="h-4 w-4" /> 7-Day Mastery Plan
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">{roadmap.title}</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">{roadmap.description}</p>
      </div>

      <div className="grid gap-4">
        {roadmap.roadmap.map((step, idx) => (
          <Card key={idx} className="relative overflow-hidden group hover:border-primary/50 transition-colors">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/20 group-hover:bg-primary transition-colors" />
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {step.day}
                </span>
              </div>
              <CardTitle className="text-lg">{step.focus}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <ul className="space-y-2">
                {step.tasks.map((task, tidx) => (
                  <li key={tidx} className="flex items-start gap-2 text-sm text-foreground/80 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    {task}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-accent/5 border-dashed border-2 border-accent/20 p-6 text-center">
        <p className="text-sm font-medium mb-4 italic">
          "Consistency is the key to mastering any subject. Follow this plan daily to see maximum results."
        </p>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          Start Day 1 Now
        </Button>
      </Card>
    </div>
  );
}