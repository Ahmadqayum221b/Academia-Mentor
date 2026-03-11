import { AcademicAssistant } from '@/components/AcademicAssistant';
import { Header } from '@/components/Header';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <AcademicAssistant />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Academia Mentor. Empathetic AI for lifelong learners.
      </footer>
    </div>
  );
}