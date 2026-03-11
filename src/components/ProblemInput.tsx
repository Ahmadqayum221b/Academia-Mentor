"use client";

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  BrainCircuit, 
  FileText, 
  X, 
  Loader2,
  Paperclip
} from 'lucide-react';
import { parseFileToText } from '@/app/actions/parse-file';
import { useToast } from '@/hooks/use-toast';

interface ProblemInputProps {
  onSolve: (description: string, fileContent?: string) => void;
}

export function ProblemInput({ onSolve }: ProblemInputProps) {
  const [input, setInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{ name: string; content: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Limit to 15MB to ensure it fits within the 20MB server action limit after base64 encoding
    if (file.size > 15 * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: "Please upload a file smaller than 15MB."
      });
      return;
    }

    setIsParsing(true);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        try {
          const textContent = await parseFileToText(base64, file.type);
          setAttachedFile({ name: file.name, content: textContent });
          toast({
            title: "File attached",
            description: `Successfully extracted text from ${file.name}. (3 Credits will be deducted)`
          });
        } catch (err: any) {
          toast({
            variant: "destructive",
            title: "Extraction failed",
            description: err.message || "Could not read this file type."
          });
        } finally {
          setIsParsing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setIsParsing(false);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to process the file."
      });
    }
  };

  const handleSubmit = () => {
    if (input.trim().length < 10 && !attachedFile) {
      toast({
        title: "More details needed",
        description: "Please provide a description or attach a document."
      });
      return;
    }
    
    let fullDescription = input;
    if (attachedFile) {
      fullDescription = `CONTEXT FROM UPLOADED FILE (${attachedFile.name}):\n${attachedFile.content}\n\nSTUDENT QUESTION:\n${input || "Please analyze the document above."}`;
    }
    
    onSolve(fullDescription, attachedFile?.content);
  };

  const removeFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Card className="border-2 border-primary/10 shadow-xl overflow-hidden">
      <CardContent className="p-0">
        <div className="p-4 bg-muted/30 border-b flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <BrainCircuit className="h-4 w-4 text-primary" />
            <span>Academic Query</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">
              FREE RESPONSE
            </Badge>
            <Badge variant="outline" className="text-[10px] bg-amber-50 text-amber-600 border-amber-200">
              +3 CREDITS FOR FILES
            </Badge>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <Textarea 
            placeholder="Describe your problem here, or upload a document for analysis..."
            className="min-h-[150px] text-lg resize-none border-none focus-visible:ring-0 p-0"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          {attachedFile && (
            <div className="flex items-center justify-between bg-primary/5 border border-primary/20 p-3 rounded-lg animate-in fade-in slide-in-from-left-2">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-2 rounded">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold truncate max-w-[200px]">{attachedFile.name}</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Content Extracted</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={removeFile} className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive">
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 gap-4">
            <div className="flex gap-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".pdf,.docx,.doc,.txt,.pptx" 
                onChange={handleFileChange}
              />
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 text-muted-foreground hover:text-primary border-dashed"
                onClick={() => fileInputRef.current?.click()}
                disabled={isParsing}
              >
                {isParsing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Paperclip className="h-4 w-4" />}
                {attachedFile ? 'Change Document' : 'Attach PDF/DOCX'}
              </Button>
            </div>

            <Button 
              size="lg" 
              onClick={handleSubmit} 
              disabled={isParsing || (input.trim().length < 10 && !attachedFile)}
              className="w-full sm:w-auto gap-2 px-8 shadow-lg hover:shadow-primary/25 transition-all"
            >
              Solve with AI Mentor
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
