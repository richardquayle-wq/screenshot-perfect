import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div role="note" className="bg-gold text-gold-foreground">
      <p className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-1.5 text-sm font-medium">
        <Info aria-hidden="true" className="size-4 shrink-0" />
        Demonstration system. All people and records are fictional.
      </p>
    </div>
  );
}
