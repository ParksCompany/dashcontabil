import { Download } from "lucide-react";

import { formatDate } from "@/app/lib/format";
import { getFileUrl } from "@/app/lib/requests/store";
import type { ServiceRequest } from "@/app/lib/requests/types";

export function DeliverySummary({ request }: { request: ServiceRequest }) {
  const { delivery } = request;
  if (!delivery) return null;

  const fileUrl = getFileUrl(request.id);

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-muted/50 p-4">
      <span className="text-xs text-muted-foreground">
        Entregue em {formatDate(delivery.deliveredAt)}
      </span>
      <p className="whitespace-pre-wrap">{delivery.message}</p>
      {delivery.fileName &&
        (fileUrl ? (
          <a
            href={fileUrl}
            download={delivery.fileName}
            className="flex items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            <Download className="size-4 shrink-0" />
            <span className="truncate">{delivery.fileName}</span>
          </a>
        ) : (
          <span className="text-muted-foreground">
            {delivery.fileName} (indisponível após recarregar a página)
          </span>
        ))}
    </div>
  );
}
