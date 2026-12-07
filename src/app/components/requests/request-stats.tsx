import { IconBadge } from "@/app/components/layout/icon-badge";
import { Skeleton } from "@/app/components/ui/skeleton";
import {
  statusLabels,
  type RequestStatus,
  type ServiceRequest,
} from "@/app/lib/requests/types";
import { statusStyles } from "@/app/lib/status";

const statuses: RequestStatus[] = ["aberta", "em_andamento", "concluida"];

export function RequestStats({
  requests,
}: {
  requests: ServiceRequest[] | null;
}) {
  if (!requests) return <Skeleton className="h-24 rounded-2xl" />;

  return (
    <div className="flex gap-2 sm:gap-4">
      {statuses.map((status, index) => (
        <div
          key={status}
          style={{ animationDelay: `${index * 80}ms` }}
          className="reveal flex flex-1 items-center justify-between gap-4 rounded-2xl border bg-card p-3 shadow-xs sm:p-5"
        >
          <span className="flex flex-col justify-between gap-1 self-stretch">
            <span className="text-xs text-muted-foreground sm:text-sm">
              {statusLabels[status]}
            </span>
            <span className="text-3xl font-semibold tracking-tight">
              {requests.filter((request) => request.status === status).length}
            </span>
          </span>
          <span className="hidden sm:flex">
            <IconBadge
              icon={statusStyles[status].icon}
              className={statusStyles[status].soft}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
