import {
  Accessibility,
  Activity,
  Baby,
  Bone,
  Brain,
  Briefcase,
  Dumbbell,
  Footprints,
  HeartPulse,
  MonitorSmartphone,
  Sprout,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";

// One simple line-icon set for the services.
const iconsBySlug: Record<string, LucideIcon> = {
  "sports-physiotherapy": Activity,
  "neurological-physiotherapy": Brain,
  "orthopaedic-physiotherapy": Bone,
  "womens-health-physiotherapy": HeartPulse,
  "paediatric-physiotherapy": Baby,
  "cardiorespiratory-physiotherapy": Wind,
  "geriatric-physiotherapy": Footprints,
  "occupational-health-ergonomics": Briefcase,
  telerehabilitation: MonitorSmartphone,
  "community-physiotherapy": Users,
  "exercise-therapy-fitness-conditioning": Dumbbell,
  "health-promotion-wellness": Sprout,
  "assistive-devices-aids": Accessibility,
};

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = iconsBySlug[slug] ?? Activity;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
