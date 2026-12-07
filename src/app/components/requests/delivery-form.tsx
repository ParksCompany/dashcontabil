"use client";

import { Button } from "@/app/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { toast } from "@/app/components/ui/toast";
import { deliverRequest } from "@/app/lib/requests/store";
import type { ServiceRequest } from "@/app/lib/requests/types";
import { findService, invoiceServiceIds } from "@/app/lib/services";

export function DeliveryForm({ request }: { request: ServiceRequest }) {
  const isInvoice = invoiceServiceIds.includes(
    findService(request.serviceName)?.id ?? "",
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const file = data.get("arquivo") as File;

    deliverRequest(
      request.id,
      String(data.get("mensagem")).trim(),
      file.name ? file : undefined,
      String(data.get("numeroNota") ?? "").trim(),
    );
    toast.add({ type: "success", title: "Serviço entregue ao cliente" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        {isInvoice && (
          <Field>
            <FieldLabel htmlFor="numeroNota">Número da nota emitida</FieldLabel>
            <Input id="numeroNota" name="numeroNota" required />
          </Field>
        )}
        <Field>
          <FieldLabel htmlFor="mensagem">Mensagem para o cliente</FieldLabel>
          <Textarea id="mensagem" name="mensagem" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="arquivo">Arquivo (opcional)</FieldLabel>
          <Input id="arquivo" name="arquivo" type="file" />
        </Field>
        <Button type="submit">Entregar serviço</Button>
      </FieldGroup>
    </form>
  );
}
