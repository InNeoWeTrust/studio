
import { SettingsForm } from "@/components/settings-form";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function SettingsPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0">
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/">
                    <ArrowLeft />
                </Link>
            </Button>
            <AppHeader />
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        <ScrollArea className="h-full">
            <div className="p-4 md:p-8">
                <div className="max-w-4xl mx-auto">
                     <h1 className="text-3xl font-bold mb-8">Settings</h1>
                     <SettingsForm />
                </div>
            </div>
        </ScrollArea>
      </main>
    </div>
  );
}
