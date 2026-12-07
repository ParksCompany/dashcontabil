import { Plus } from "lucide-react";

import { Button } from "@/app/components/ui/button";

export function OverviewHeading() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Visão geral</h1>
        <p className="text-sm text-muted-foreground">
          Acompanhe as solicitações de serviços contábeis.
        </p>
      </div>
      <Button disabled>
        <Plus />
        Nova solicitação
      </Button>
    </div>
  );
}
