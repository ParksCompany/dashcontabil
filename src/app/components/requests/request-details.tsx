"use client";

import type { Role } from "@/app/components/layout/navigation";
import { DeliveryForm } from "@/app/components/requests/delivery-form";
import { DeliverySummary } from "@/app/components/requests/delivery-summary";
import { RequestTimeline } from "@/app/components/requests/request-timeline";
import { StatusBadge } from "@/app/components/requests/status-badge";
import { WhatsappNotice } from "@/app/components/requests/whatsapp-notice";
import { Button } from "@/app/components/ui/button";
import { Separator } from "@/app/components/ui/separator";
import {
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/app/components/ui/sheet";
import { formatDate, formatProtocol } from "@/app/lib/format";
import { startRequest } from "@/app/lib/requests/store";
import type { ServiceRequest } from "@/app/lib/requests/types";

export function RequestDetails({
  request,
  role,
}: {
  request: ServiceRequest;
  role: Role;
}) {
  return (
    <>
      <SheetHeader className="border-b p-5">
        <SheetTitle>{request.serviceName}</SheetTitle>
        <SheetDescription>
          {request.clientName} · {formatProtocol(request.id)} ·{" "}
          {formatDate(request.createdAt)}
        </SheetDescription>
      </SheetHeader>
      <div className="flex flex-col gap-5 overflow-y-auto px-5 pb-5">
        <StatusBadge status={request.status} />
        <RequestTimeline request={request} />
        {role === "contador" && request.clientDocument && (
          <p className="text-muted-foreground">
            CNPJ {request.clientDocument} · WhatsApp {request.clientPhone}
          </p>
        )}
        {request.details.length > 0 && (
          <dl className="flex flex-col gap-3 rounded-xl border p-4">
            {request.details.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-0.5">
                <dt className="text-xs text-muted-foreground">{detail.label}</dt>
                <dd className="whitespace-pre-wrap">{detail.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <DeliverySummary request={request} />
        {role === "contador" && <WhatsappNotice request={request} />}
        {role === "contador" && request.status !== "concluida" && (
          <>
            <Separator />
            {request.status === "aberta" ? (
              <Button onClick={() => startRequest(request.id)}>
                Iniciar atendimento
              </Button>
            ) : (
              <DeliveryForm key={request.id} request={request} />
            )}
          </>
        )}
      </div>
    </>
  );
}
