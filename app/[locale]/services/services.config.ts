import { Brain, Code, Rocket, Sparkles, Users, Zap, type LucideIcon } from "lucide-react";

export interface ServiceDef {
  slug: string;
  icon: LucideIcon;
  titleKey: string;
}

export interface TrainingDef {
  popupId: string;
  icon: LucideIcon;
  titleKey: string;
}

export const SERVICES: readonly ServiceDef[] = [
  { slug: "smart-business-solutions", icon: Code, titleKey: "0" },
  { slug: "smart-business-insights", icon: Zap, titleKey: "1" },
  { slug: "ai-agents-development", icon: Brain, titleKey: "2" },
  { slug: "smart-content-creation", icon: Sparkles, titleKey: "3" },
  { slug: "smart-work-automation", icon: Rocket, titleKey: "4" },
  { slug: "customer-experience", icon: Users, titleKey: "5" },
] as const;

export const TRAININGS: readonly TrainingDef[] = [
  { popupId: "ai-fundamentals", icon: Brain, titleKey: "0" },
  { popupId: "ai-creatives", icon: Sparkles, titleKey: "1" },
] as const;

export const POPUP_KEY_MAP: Record<string, string> = {
  "ai-fundamentals": "aiFundamentals",
  "ai-creatives": "aiCreatives",
};
