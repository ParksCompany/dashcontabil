import { Check } from "lucide-react";

import { formatDate } from "@/app/lib/format";
import type { ServiceRequest } from "@/app/lib/requests/types";

export function RequestTimeline({ request }: { request: ServiceRequest }) {
  const steps = [
    { label: "Solicitação enviada", date: request.createdAt },
    { label: "Em atendimento", date: request.startedAt },
    { label: "Serviço entregue", date: request.delivery?.deliveredAt },
  ];

  return (
    <ol className="flex flex-col">
      {steps.map((step, index) => (
        <li key={step.label} className="flex gap-3">
          <span className="flex flex-col items-center">
            <span
              className={`flex size-6 items-center justify-center rounded-full border-2 transition-colors ${
                step.date
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card"
              }`}
            >
              {step.date && <Check className="size-3" />}
            </span>
            {index < steps.length - 1 && (
              <span
                className={`w-0.5 flex-1 ${steps[index + 1].date ? "bg-primary" : "bg-border"}`}
              />
            )}
          </span>
          <span className="flex flex-col gap-0.5 pb-4">
            <span className={step.date ? "font-medium" : "text-muted-foreground"}>
              {step.label}
            </span>
            <span className="text-xs text-muted-foreground">
              {step.date ? formatDate(step.date) : "Aguardando"}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
