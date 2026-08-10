import React from "react";
import {
  ArrowRight,
  ChevronRight,
  Check,
  Play,
  Pause,
  User,
  Phone,
  Mail,
  ArrowUpRight,
  Leaf,
  Waves,
  ShieldCheck,
  Sparkles,
  Building2,
  HelpCircle,
  LucideProps,
} from "lucide-react";

export type IconName =
  | "arrowRight"
  | "chevronRight"
  | "check"
  | "play"
  | "pause"
  | "user"
  | "phone"
  | "mail"
  | "arrowUpRight"
  | "leaf"
  | "waves"
  | "shieldCheck"
  | "sparkles"
  | "building"
  | "help"
  | string;

interface IconProps extends Omit<LucideProps, "ref"> {
  name: IconName;
  size?: number;
  className?: string;
}

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  arrowRight: ArrowRight,
  chevronRight: ChevronRight,
  check: Check,
  play: Play,
  pause: Pause,
  user: User,
  phone: Phone,
  mail: Mail,
  arrowUpRight: ArrowUpRight,
  leaf: Leaf,
  waves: Waves,
  shieldCheck: ShieldCheck,
  sparkles: Sparkles,
  building: Building2,
  help: HelpCircle,
};

export function Icon({ name, size = 20, className = "", ...props }: IconProps) {
  const IconComponent = iconMap[name] || ArrowRight;
  return <IconComponent size={size} className={className} {...props} />;
}
