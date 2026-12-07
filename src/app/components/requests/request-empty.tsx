import Link from "next/link";
import { Inbox } from "lucide-react";

import type { Role } from "@/app/components/layout/navigation";
import { Button } from "@/app/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/components/ui/empty";
import { loadExamples } from "@/app/lib/requests/store";

export function RequestEmpty({
  role,
  hasRequests,
}: {
  role: Role;
  hasRequests: boolean;
}) {
  return (
    <Empty className="reveal border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Nada por aqui</EmptyTitle>
        <EmptyDescription>
          {hasRequests
            ? "Nenhuma solicitação corresponde ao filtro."
            : role === "cliente"
              ? "Suas solicitações aparecerão aqui."
              : "As solicitações dos clientes aparecerão aqui."}
        </EmptyDescription>
      </EmptyHeader>
      {!hasRequests && (
        <EmptyContent className="flex-row justify-center">
          {role === "cliente" && (
            <Button nativeButton={false} render={<Link href="/cliente" />}>
              Ver serviços
            </Button>
          )}
          {role === "contador" && (
            <Button variant="outline" onClick={loadExamples}>
              Carregar exemplos
            </Button>
          )}
        </EmptyContent>
      )}
    </Empty>
  );
}
