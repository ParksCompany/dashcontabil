import { formatMoney, formatMonth, parseMoney } from "@/app/lib/format";
import type { Service, ServiceField } from "@/app/lib/services";

// Converte o formulário de um serviço nos dados da solicitação.
export function readRequestForm(service: Service, data: FormData) {
  const text = (name: string) => String(data.get(name) ?? "").trim();

  function readValue(field: ServiceField) {
    if (field.type === "products") {
      const quantities = data.getAll("quantidade");

      return data
        .getAll("produto")
        .map((product, index) => `${quantities[index]}x ${product}`)
        .join("\n");
    }

    const value = text(field.name);
    if (!value) return "";
    if (field.type === "month") return formatMonth(value);
    if (field.type === "money") return formatMoney(parseMoney(value));
    return value;
  }

  const details = service.fields.map((field) => ({
    label: field.section ? `${field.section}: ${field.label}` : field.label,
    value: readValue(field),
  }));
  details.push({ label: "Observações", value: text("observacoes") });

  const amount = text("valor") || text("faturamento");
  // No cancelamento, o tipo e o número identificam a nota.
  const invoiceNumber = text("numero");
  const year = text("ano");

  return {
    serviceName: service.name,
    details: details.filter((detail) => detail.value),
    ...(amount && { amount: parseMoney(amount) }),
    ...(invoiceNumber && { invoiceNumber }),
    ...(year && { referenceYear: Number(year) }),
  };
}
