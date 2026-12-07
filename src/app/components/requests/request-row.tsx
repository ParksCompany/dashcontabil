import { ChevronRight, FileText } from "lucide-react";

import { IconBadge } from "@/app/components/layout/icon-badge";
import type { Role } from "@/app/components/layout/navigation";
import { StatusBadge } from "@/app/components/requests/status-badge";
import { getDeadline, isOverdue } from "@/app/lib/deadline";
import { formatDate, formatProtocol } from "@/app/lib/format";
import type { ServiceRequest } from "@/app/lib/requests/types";
import { findService } from "@/app/lib/services";
import { tones } from "@/app/lib/tones";

export function RequestRow({
  request,
  role,
  onSelect,
}: {
  request: ServiceRequest;
  role: Role;
  onSelect: (id: string) => void;
}) {
  const service = findService(request.serviceName);

  return (
    <button
      type="button"
      onClick={() => onSelect(request.id)}
      className="group flex w-full items-center gap-4 rounded-2xl border bg-card p-4 text-left shadow-xs transition-all outline-none hover:border-primary/40 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <IconBadge
        icon={service?.icon ?? FileText}
        className={tones[service?.category.tone ?? "indigo"].soft}
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-sm font-medium">
          {request.serviceName}
        </span>
        <span className="truncate text-xs text-muted-foreground">
          {role === "contador" && `${request.clientName} · `}
          {formatProtocol(request.id)} · {formatDate(request.createdAt)}
        </span>
        {request.status !== "concluida" && (
          <span
            className={`text-xs ${isOverdue(request) ? "font-medium text-destructive" : "text-muted-foreground"}`}
          >
            {isOverdue(request) ? "Prazo vencido em " : "Entregar até "}
            {formatDate(getDeadline(request).toISOString())}
          </span>
        )}
        <span className="flex sm:hidden">
          <StatusBadge status={request.status} />
        </span>
      </span>
      <span className="hidden sm:flex">
        <StatusBadge status={request.status} />
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
    </button>
  );
}
