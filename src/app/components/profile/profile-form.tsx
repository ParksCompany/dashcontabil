"use client";

import { Button } from "@/app/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import { Skeleton } from "@/app/components/ui/skeleton";
import { toast } from "@/app/components/ui/toast";
import { useProfile } from "@/app/hooks/use-profile";
import { formatCnpj } from "@/app/lib/format";
import { saveProfile, type Profile } from "@/app/lib/profile/store";

const fields = [
  { name: "name", label: "Nome ou nome fantasia", type: "text" },
  { name: "document", label: "CNPJ do MEI", type: "text" },
  { name: "email", label: "E-mail", type: "email" },
  { name: "phone", label: "WhatsApp com DDD", type: "tel" },
  { name: "city", label: "Cidade e estado", type: "text" },
] as const;

export function ProfileForm() {
  const profile = useProfile();

  if (profile === undefined) return <Skeleton className="h-96 rounded-2xl" />;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(
      fields.map(({ name }) => [name, String(data.get(name)).trim()]),
    ) as Profile;

    saveProfile(values);
    toast.add({ type: "success", title: "Cadastro salvo" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="reveal rounded-2xl border bg-card p-6 shadow-xs"
    >
      <FieldGroup>
        {fields.map((field) => (
          <Field key={field.name}>
            <FieldLabel htmlFor={field.name}>{field.label}</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              type={field.type}
              defaultValue={profile?.[field.name]}
              required
              {...(field.name === "document" && {
                placeholder: "00.000.000/0000-00",
                minLength: 18,
                title: "Informe os 14 caracteres do CNPJ",
                onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
                  event.target.value = formatCnpj(event.target.value);
                },
              })}
            />
          </Field>
        ))}
        <Button type="submit" size="lg">
          Salvar cadastro
        </Button>
      </FieldGroup>
    </form>
  );
}
