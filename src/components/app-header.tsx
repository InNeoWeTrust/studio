
import { Logo } from "@/components/icons";

export function AppHeader() {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      <Logo className="size-12" />
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Voz
        </h1>
        <p className="text-xs text-primary-foreground drop-shadow-sm">
          It takes a village to protect one
        </p>
      </div>
    </div>
  );
}
