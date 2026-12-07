import { ProductsField } from "@/app/components/services/products-field";
import { Field, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/app/components/ui/native-select";
import { Textarea } from "@/app/components/ui/textarea";
import type { ServiceField as ServiceFieldConfig } from "@/app/lib/services";

export function ServiceField({ field }: { field: ServiceFieldConfig }) {
  const props = {
    id: field.name,
    name: field.name,
    required: !field.optional,
  };

  if (field.type === "products") return <ProductsField label={field.label} />;

  return (
    <>
      {field.section && (
        <h3 className="border-t pt-5 font-semibold">{field.section}</h3>
      )}
      <Field>
        <FieldLabel htmlFor={field.name}>
          {field.label}
          {field.optional && field.type !== "money" && " (opcional)"}
        </FieldLabel>
        {field.type === "textarea" ? (
          <Textarea {...props} />
        ) : field.type === "select" ? (
          <NativeSelect {...props} className="w-full">
            {field.options?.map((option) => (
              <NativeSelectOption key={option} value={option}>
                {option}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        ) : field.type === "money" ? (
          <Input
            {...props}
            inputMode="decimal"
            placeholder="0,00"
            pattern="(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?"
            title="Use o formato 1.234,56"
          />
        ) : (
          <Input {...props} type={field.type} />
        )}
      </Field>
    </>
  );
}
