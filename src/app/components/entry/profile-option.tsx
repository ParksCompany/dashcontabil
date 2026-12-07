import Link from "next/link";
import { ArrowRight, CircleCheck, type LucideIcon } from "lucide-react";

import { IconBadge } from "@/app/components/layout/icon-badge";

export function ProfileOption({
  href,
  title,
  description,
  highlights,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-1 flex-col gap-5 rounded-3xl border bg-card p-6 text-foreground shadow-xl shadow-indigo-950/20 transition-all duration-300 outline-none hover:-translate-y-1.5 hover:shadow-2xl focus-visible:ring-3 focus-visible:ring-ring"
    >
      <IconBadge icon={icon} className="bg-primary text-primary-foreground" />
      <span className="flex flex-col gap-1">
        <span className="text-lg font-semibold">{title}</span>
        <span className="text-sm text-muted-foreground">{description}</span>
      </span>
      <span className="flex flex-1 flex-col gap-2">
        {highlights.map((highlight) => (
          <span key={highlight} className="flex items-center gap-2 text-sm">
            <CircleCheck className="size-4 shrink-0 text-emerald-600" />
            {highlight}
          </span>
        ))}
      </span>
      <span className="flex items-center gap-2 text-sm font-medium text-primary">
        Entrar
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
