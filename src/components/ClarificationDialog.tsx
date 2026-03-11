"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquareQuote, HelpCircle, ArrowRight, X } from 'lucide-react';

interface ClarificationDialogProps {
  questions: string[];
  onRespond: (response: string) => void;
  onCancel: () => void;
}

export function ClarificationDialog({ questions, onRespond, onCancel }: ClarificationDialogProps) {
  const [response, setResponse] = useState('');

  return (
    <Card className="border-2 border-accent/20 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500">
      <CardHeader className="bg-accent/5 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-accent p-2 rounded-full">
            <HelpCircle className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <CardTitle>Needs a bit more context</CardTitle>
            <p className="text-sm text-muted-foreground">To provide the most accurate solution, I need some help.</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-3">
          {questions.map((q, i) => (
            <div key={i} className="flex gap-3 bg-muted/40 p-4 rounded-lg border border-accent/10">
              <MessageSquareQuote className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{q}</p>
            </div>
          ))}
        </div>
        
        <div className="space-y-3">
          <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground px-1">
            Your Response
          </label>
          <Textarea 
            placeholder="Provide additional details or answer the questions above..."
            className="min-h-[120px] resize-none border-accent/10 focus-visible:ring-accent/30"
            value={response}
            onChange={(e) => setResponse(e.target.value)}
          />
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button 
          disabled={response.trim().length < 5}
          onClick={() => onRespond(response)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}