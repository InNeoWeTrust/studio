
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppHeader } from '@/components/app-header';

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <div className="text-center">
        <AppHeader />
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
