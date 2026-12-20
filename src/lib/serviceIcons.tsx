import React from 'react';
import {
  Workflow, Cpu, Brain, Globe, Compass, Code2, Bot, Database, ShieldCheck, LineChart, Smartphone,
  MessageSquare, FileText, Layers, Zap, Users, Search, Cloud, Settings, Lightbulb, GraduationCap,
  Rocket, ShoppingCart, Languages, type LucideIcon,
} from 'lucide-react';

/** Icons an admin can pick for a service. Keys are stored in service_items.icon. */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Workflow, Cpu, Brain, Globe, Compass, Code2, Bot, Database, ShieldCheck, LineChart, Smartphone,
  MessageSquare, FileText, Layers, Zap, Users, Search, Cloud, Settings, Lightbulb, GraduationCap,
  Rocket, ShoppingCart, Languages,
};

export const SERVICE_ICON_NAMES = Object.keys(SERVICE_ICONS);

/** The chosen icon, or a sensible one guessed from the title for services saved before icons worked. */
export const ServiceIcon: React.FC<{ icon?: string | null; title?: string; className?: string }> = ({
  icon,
  title = '',
  className = 'size-5 text-primary',
}) => {
  let Icon: LucideIcon | undefined = icon ? SERVICE_ICONS[icon] : undefined;
  if (!Icon) {
    if (/automat/i.test(title)) Icon = Workflow;
    else if (/consult/i.test(title)) Icon = Compass;
    else Icon = Code2;
  }
  return <Icon className={className} aria-hidden="true" />;
};
