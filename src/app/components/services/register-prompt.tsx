import Link from "next/link";
import { UserRoundPlus } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/components/ui/empty";

export function RegisterPrompt() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <UserRoundPlus />
        </EmptyMedia>
        <EmptyTitle>Faça seu cadastro</EmptyTitle>
        <EmptyDescription>
          Precisamos do CNPJ do seu MEI antes do primeiro pedido.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button nativeButton={false} render={<Link href="/cliente/cadastro" />}>
          Cadastrar
        </Button>
      </EmptyContent>
    </Empty>
  );
}
