
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">Voz</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your community safety network.
        </p>
        <Button asChild className="mt-8">
          <Link href="/home">Enter App</Link>
        </Button>
      </div>
    </div>
  );
}
