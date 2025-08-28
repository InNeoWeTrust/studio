import { Logo } from "@/components/icons";

export function AppHeader() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Logo className="size-8" />
      <h1 className="text-xl font-bold tracking-tight text-foreground">
        Voz Alerts
      </h1>
    </div>
  );
}
