import {
  Bot,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  Gauge,
  Globe,
  Network,
  Palette,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/content/services";

const icons: Record<ServiceIcon, LucideIcon> = {
  bot: Bot,
  sparkles: Sparkles,
  gauge: Gauge,
  eye: Eye,
  workflow: Workflow,
  building: Building2,
  users: Users,
  cloud: Cloud,
  smartphone: Smartphone,
  shopping: ShoppingCart,
  palette: Palette,
  plug: Plug,
  shield: ShieldCheck,
  database: Database,
  code: Code2,
  globe: Globe,
  cpu: Cpu,
  wrench: Wrench,
  network: Network,
};

export function ServiceIconGlyph({ name, className }: { name: ServiceIcon; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
