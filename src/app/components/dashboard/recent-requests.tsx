import { Inbox } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/components/ui/empty";

export function RecentRequests() {
  return (
    <Card className="flex-1">
      <CardHeader>
        <CardTitle>Solicitações recentes</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Inbox />
            </EmptyMedia>
            <EmptyTitle>Nenhuma solicitação ainda</EmptyTitle>
            <EmptyDescription>
              As solicitações de serviços aparecerão aqui.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardContent>
    </Card>
  );
}
