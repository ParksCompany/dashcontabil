import { ArrowRight, CircleCheck } from "lucide-react";

import { IconBadge } from "@/app/components/layout/icon-badge";
import type { Service } from "@/app/lib/services";
import { tones, type Tone } from "@/app/lib/tones";

export function ServiceCard({
  service,
  tone,
  onSelect,
}: {
  service: Service;
  tone: Tone;
  onSelect: (service: Service) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      className={`group flex flex-1 flex-col gap-4 rounded-2xl border bg-card p-5 text-left shadow-xs transition-all duration-300 outline-none hover:-translate-y-1 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50 ${tones[tone].border}`}
    >
      <span className="flex items-start justify-between gap-3">
        <IconBadge
          icon={service.icon}
          className={`transition-transform duration-300 group-hover:scale-110 ${tones[tone].soft}`}
        />
        <ArrowRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
      </span>
      <span className="flex flex-1 flex-col gap-1">
        <span className="font-medium">{service.name}</span>
        <span className="text-sm text-muted-foreground">
          {service.description}
        </span>
      </span>
      <span className="flex items-center gap-1.5 border-t pt-3 text-xs text-muted-foreground">
        <CircleCheck className="size-3.5 shrink-0 text-emerald-600" />
        {service.delivers}
      </span>
    </button>
  );
}
