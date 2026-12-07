import { Badge } from "@/app/components/ui/badge";
import { statusLabels, type RequestStatus } from "@/app/lib/requests/types";
import { statusStyles } from "@/app/lib/status";

export function StatusBadge({ status }: { status: RequestStatus }) {
  const { icon: Icon, soft } = statusStyles[status];

  return (
    <Badge variant="secondary" className={`h-6 ${soft}`}>
      <Icon />
      {statusLabels[status]}
    </Badge>
  );
}
