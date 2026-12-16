import {
  ChartColumn,
  Compass,
  Eye,
  Heart,
  Layers,
  Lightbulb,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Rocket,
  Search,
  Target,
  TrendingUp,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/types/content";

const icons = {
  megaphone: Megaphone,
  pen: PenTool,
  target: Target,
  monitor: MonitorSmartphone,
  compass: Compass,
  chart: ChartColumn,
  lightbulb: Lightbulb,
  trending: TrendingUp,
  heart: Heart,
  eye: Eye,
  search: Search,
  rocket: Rocket,
  layers: Layers,
} satisfies Record<IconKey, unknown>;

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
