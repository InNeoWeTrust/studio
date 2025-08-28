
import { SettingsForm } from "@/components/settings-form";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/">
                    <ArrowLeft />
                </Link>
            </Button>
            <AppHeader />
        </div>
      </header>
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">Alert Settings</h2>
        <SettingsForm />
      </main>
    </div>
  );
}
