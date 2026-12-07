"use client";

import { Building2, Clock, Send } from "lucide-react";

import { RegisterPrompt } from "@/app/components/services/register-prompt";
import { ServiceField } from "@/app/components/services/service-field";
import { Button } from "@/app/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { SheetFooter } from "@/app/components/ui/sheet";
import { Textarea } from "@/app/components/ui/textarea";
import { toast } from "@/app/components/ui/toast";
import { useProfile } from "@/app/hooks/use-profile";
import { DEADLINE_HOURS } from "@/app/lib/deadline";
import { createRequest } from "@/app/lib/requests/store";
import { readRequestForm } from "@/app/lib/requests/read-form";
import type { Service } from "@/app/lib/services";

export function RequestForm({
  service,
  onSent,
}: {
  service: Service;
  onSent: () => void;
}) {
  const profile = useProfile();

  if (!profile) return <RegisterPrompt />;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    createRequest(profile!, readRequestForm(service, data));
    toast.add({
      type: "success",
      title: "Solicitação enviada",
      description: service.name,
    });
    onSent();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-1 flex-col overflow-hidden"
    >
      <FieldGroup className="flex-1 overflow-y-auto px-5 pt-1 pb-5">
        <div className="flex items-center gap-3 rounded-xl bg-muted p-3">
          <Building2 className="size-4 shrink-0 text-primary" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-medium">{profile.name}</span>
            <span className="text-xs text-muted-foreground">
              CNPJ {profile.document}
            </span>
          </span>
        </div>
        {service.fields.map((field) => (
          <ServiceField key={field.name} field={field} />
        ))}
        <Field>
          <FieldLabel htmlFor="observacoes">Observações (opcional)</FieldLabel>
          <Textarea id="observacoes" name="observacoes" />
        </Field>
      </FieldGroup>
      <SheetFooter className="border-t p-5">
        <span className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          Prazo de atendimento: até {DEADLINE_HOURS} horas
        </span>
        <Button type="submit" size="lg">
          <Send />
          Enviar solicitação
        </Button>
      </SheetFooter>
    </form>
  );
}
