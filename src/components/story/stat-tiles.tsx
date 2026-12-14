import { clinics, services } from "../../../content";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/motion/count-up";

// Brochure-style number tiles that count up. All values are timeless facts.
export function StatTiles({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  const firstYear = Math.min(...clinics.map((clinic) => clinic.since));
  const tiles = [
    { value: firstYear, label: "Founded" },
    { value: clinics.length, label: clinics.length === 1 ? "Country" : "Countries" },
    { value: services.length, label: "Clinic services" },
  ];

  return (
    <dl className={cn("grid grid-cols-3 gap-2 sm:gap-3", className)}>
      {tiles.map((tile, index) => (
        <div
          key={tile.label}
          data-reveal
          data-reveal-delay={String(index * 0.1)}
          className={cn(
            "rounded-2xl px-2 py-4 text-center sm:px-3",
            inverse ? "bg-white/[0.07] ring-1 ring-white/10" : "border border-clinic-mint bg-clinic-ice",
          )}
        >
          <dt className="sr-only">{tile.label}</dt>
          <dd>
            <span className={cn("block text-3xl font-extrabold tabular-nums md:text-4xl", inverse ? "text-clinic-aqua" : "text-primary")}>
              <CountUp value={tile.value} />
            </span>
            <span className={cn("mt-1 block text-xs font-semibold md:text-sm", inverse ? "text-white/70" : "text-muted-foreground")}>
              {tile.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
