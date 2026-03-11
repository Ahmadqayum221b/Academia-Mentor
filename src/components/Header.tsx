import { GraduationCap, Lightbulb, Coins } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg shadow-sm">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-headline font-bold tracking-tight text-primary">
            Academia Mentor
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full border border-border">
            <Coins className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-bold">15 Credits</span>
            <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] hover:bg-primary/10 hover:text-primary">
              TOP UP
            </Button>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-sm font-medium text-muted-foreground border-l pl-4">
            <Lightbulb className="h-4 w-4 text-accent" />
            <span>Learning Mode</span>
          </div>
        </div>
      </div>
    </header>
  );
}