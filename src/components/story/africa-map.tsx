import { africaMap } from "../../../content/africa-map";
import { cn } from "@/lib/utils";

// Map of Africa highlighting The Gambia and Rwanda, with pulsing markers and
// a dashed line joining the two clinics.
export function AfricaMap({
  className,
  inverse = false,
  caption = true,
}: {
  className?: string;
  inverse?: boolean;
  caption?: boolean;
}) {
  const { width, height, rest, gambia, rwanda, points } = africaMap;
  const [gx, gy] = points.gambia;
  const [rx, ry] = points.rwanda;
  const land = inverse ? "rgba(255,255,255,0.12)" : "hsl(var(--secondary))";
  const edge = inverse ? "rgba(255,255,255,0.18)" : "#fff";
  const text = inverse ? "#ffffff" : "#0a3340";

  return (
    <figure className={className}>
      <svg
        viewBox={`-10 -10 ${width + 20} ${height + 20}`}
        role="img"
        aria-labelledby="africa-map-title"
        className="h-auto w-full overflow-visible"
      >
        <title id="africa-map-title">
          Map of Africa highlighting The Gambia and Rwanda, where Oleander Physio Clinic has clinics
        </title>
        <path d={rest} fill={land} stroke={edge} strokeWidth={0.6} />
        <path d={gambia} fill="#7cccd4" />
        <path d={rwanda} fill="#7cccd4" />
        <path
          d={`M ${gx} ${gy} Q ${(gx + rx) / 2} ${Math.min(gy, ry) - 70} ${rx} ${ry}`}
          fill="none"
          stroke="#7cccd4"
          strokeWidth={1.6}
          strokeDasharray="5 6"
          className="map-route"
        />
        {(
          [
            ["gambia", "The Gambia", -1],
            ["rwanda", "Rwanda", 1],
          ] as const
        ).map(([id, label, side]) => {
          const [x, y] = points[id];
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={7} fill="#057e91" className="map-pulse" style={{ transformOrigin: `${x}px ${y}px` }} />
              <circle cx={x} cy={y} r={5} fill="#057e91" stroke="#fff" strokeWidth={1.8} />
              <text
                x={side < 0 ? x + 2 : x + 14}
                y={side < 0 ? y - 16 : y + 5}
                fontSize={15}
                fontWeight={700}
                fill={text}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      {caption ? (
        <figcaption className={cn("mt-3 text-center text-sm font-semibold", inverse ? "text-white/70" : "text-muted-foreground")}>
          More countries to come
        </figcaption>
      ) : null}
    </figure>
  );
}
