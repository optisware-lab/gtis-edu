import {
  Apple,
  Award,
  BookOpen,
  Baby,
  Briefcase,
  Bus,
  Cake,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Lightbulb,
  Mountain,
  Palette,
  PartyPopper,
  School,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { SVGProps } from "react";

export const iconMap: Record<string, LucideIcon> = {
  apple: Apple,
  award: Award,
  "book-open": BookOpen,
  baby: Baby,
  briefcase: Briefcase,
  bus: Bus,
  cake: Cake,
  "graduation-cap": GraduationCap,
  "heart-handshake": HeartHandshake,
  landmark: Landmark,
  lightbulb: Lightbulb,
  mountain: Mountain,
  palette: Palette,
  "party-popper": PartyPopper,
  school: School,
  sparkles: Sparkles,
  trophy: Trophy,
  users: Users,
};

/* Brand marks (Lucide no longer ships brand icons) */
type P = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63a20.6 20.6 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.9v2.15H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2.5a9.43 9.43 0 0 0-8.1 14.26L2.5 21.5l4.86-1.4A9.43 9.43 0 1 0 12.04 2.5Zm0 17.2a7.77 7.77 0 0 1-3.96-1.08l-.28-.17-2.89.83.85-2.8-.19-.3a7.77 7.77 0 1 1 6.47 3.52Zm4.27-5.8c-.23-.12-1.38-.68-1.6-.76-.21-.08-.37-.12-.53.12-.15.23-.6.76-.74.91-.14.16-.27.18-.5.06-.24-.12-1-.37-1.9-1.17-.7-.63-1.18-1.4-1.32-1.64-.14-.23-.01-.36.1-.48.11-.1.24-.27.35-.4.12-.14.16-.24.24-.4.08-.15.04-.29-.02-.4-.06-.12-.53-1.28-.73-1.75-.19-.46-.39-.4-.53-.4h-.45a.87.87 0 0 0-.63.29c-.22.23-.83.8-.83 1.97 0 1.16.85 2.28.97 2.44.12.16 1.67 2.55 4.05 3.57.57.25 1.01.4 1.35.5.57.18 1.08.16 1.49.1.45-.07 1.38-.57 1.58-1.11.2-.55.2-1.02.13-1.12-.05-.1-.21-.16-.44-.28Z" />
    </svg>
  );
}
