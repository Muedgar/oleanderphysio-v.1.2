import { cn } from "@/lib/utils";

// Diagonal rounded bars, the brochure's signature decoration.
export function DecoBars({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const colors =
    tone === "light"
      ? ["bg-clinic-mint/80", "bg-clinic-teal/15", "bg-clinic-ink/90"]
      : ["bg-white/10", "bg-clinic-aqua/20", "bg-clinic-teal/40"];
  return (
    <div className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)} aria-hidden="true">
      <span className={cn("deco-bar animate-float -right-24 -top-16 h-24 w-[26rem]", colors[0])} />
      <span
        className={cn("deco-bar animate-float -right-10 top-28 h-10 w-64", colors[1])}
        style={{ animationDelay: "1.5s" }}
      />
      <span
        className={cn("deco-bar animate-float -right-40 top-6 hidden h-16 w-80 md:block", colors[2])}
        style={{ animationDelay: "3s", opacity: tone === "light" ? 0.9 : 1 }}
      />
    </div>
  );
}
