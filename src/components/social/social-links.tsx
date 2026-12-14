import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTiktok,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

import { activeSocialLinks } from "../../../content";
import { cn } from "@/lib/utils";

const icons = {
  instagram: faInstagram,
  facebook: faFacebookF,
  tiktok: faTiktok,
  youtube: faYoutube,
} as const;

type SocialLinksProps = {
  tone?: "default" | "inverse";
  size?: "sm" | "md";
  className?: string;
};

export function SocialLinks({
  tone = "default",
  size = "md",
  className,
}: SocialLinksProps) {
  if (!activeSocialLinks.length) return null;

  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {activeSocialLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Oleander Physio Clinic on ${link.label}`}
            className={cn(
              "focus-ring inline-flex items-center justify-center rounded-full transition-colors",
              size === "sm" ? "size-8 text-sm" : "size-10 text-base",
              tone === "inverse"
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <FontAwesomeIcon
              icon={icons[link.id]}
              className="size-[1em]"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
