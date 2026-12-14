import { clinics, services } from "../../../content";
import { cn } from "@/lib/utils";

// Brochure-style number tiles. All values are timeless facts.
export function StatTiles({ className }: { className?: string }) {
  const firstYear = Math.min(...clinics.map((clinic) => clinic.since));
  const tiles = [
    { value: String(firstYear), label: "Founded" },
    { value: String(clinics.length), label: clinics.length === 1 ? "Country" : "Countries" },
    { value: String(services.length), label: "Clinic services" },
  ];

  return (
    <dl className={cn("grid grid-cols-3 gap-3", className)}>
      {tiles.map((tile, index) => (
        <div
          key={tile.label}
          data-reveal
          data-reveal-delay={String(index * 0.08)}
          className="rounded-2xl border border-clinic-mint bg-clinic-ice px-3 py-4 text-center"
        >
          <dt className="sr-only">{tile.label}</dt>
          <dd>
            <span className="block text-3xl font-extrabold text-primary md:text-4xl">
              {tile.value}
            </span>
            <span className="mt-1 block text-xs font-semibold text-muted-foreground md:text-sm">
              {tile.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
