import { africaMap } from "../../../content/africa-map";

// Simple map of Africa highlighting the countries where Oleander has clinics.
export function AfricaMap({ className }: { className?: string }) {
  const { width, height, rest, gambia, rwanda, points } = africaMap;

  return (
    <figure className={className}>
      <svg
        viewBox={`-10 -10 ${width + 20} ${height + 20}`}
        role="img"
        aria-labelledby="africa-map-title"
        className="h-auto w-full"
      >
        <title id="africa-map-title">
          Map of Africa highlighting The Gambia and Rwanda, where Oleander Physio Clinic has
          clinics
        </title>
        <path d={rest} fill="hsl(var(--secondary))" stroke="#fff" strokeWidth={0.6} />
        <path d={gambia} fill="hsl(var(--primary))" />
        <path d={rwanda} fill="hsl(var(--primary))" />
        {(
          [
            ["gambia", "The Gambia", -1],
            ["rwanda", "Rwanda", 1],
          ] as const
        ).map(([id, label, side]) => {
          const [x, y] = points[id];
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={11} fill="hsl(var(--primary))" opacity={0.18} />
              <circle cx={x} cy={y} r={4.5} fill="hsl(var(--primary))" stroke="#fff" strokeWidth={1.5} />
              <text
                x={side < 0 ? x + 2 : x + 14}
                y={side < 0 ? y - 16 : y + 4}
                fontSize={15}
                fontWeight={700}
                fill="#102a2a"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-center text-sm font-semibold text-muted-foreground">
        More countries to come
      </figcaption>
    </figure>
  );
}
