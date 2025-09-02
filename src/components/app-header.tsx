
import { Logo } from "@/components/icons";

export function AppHeader() {
  return (
    <div className="flex items-center gap-2 px-2 py-1">
      <Logo className="size-10" />
      <div>
        <h1 className="text-xl font-bold tracking-tight text-sidebar-foreground">
          Voz
        </h1>
        <p className="text-[10px] text-sidebar-foreground leading-tight drop-shadow">
          Your Voice. Your Safety. Our Community
        </p>
      </div>
    </div>
  );
}
