import type { ServiceRequest } from "@/app/lib/requests/types";
import { findService, invoiceServiceIds } from "@/app/lib/services";

// Serviço e comércio têm numerações próprias.
function invoiceKey(type?: string, number?: string) {
  return `${type}:${number}`;
}

// Notas emitidas (entregues) de um cliente, sem as que foram canceladas.
export function getInvoices(requests: ServiceRequest[], document: string) {
  const delivered = requests.filter(
    (request) =>
      request.clientDocument === document && request.status === "concluida",
  );
  const cancelled = new Set(
    delivered
      .filter(
        (request) =>
          findService(request.serviceName)?.id === "cancelamento-nota",
      )
      .map((request) =>
        invoiceKey(
          request.details.find((detail) => detail.label === "Tipo da nota")
            ?.value,
          request.invoiceNumber,
        ),
      ),
  );

  return delivered.filter((request) => {
    const id = findService(request.serviceName)?.id ?? "";
    const type = id === "nota-servico" ? "Serviço" : "Comércio";

    return (
      invoiceServiceIds.includes(id) &&
      !cancelled.has(invoiceKey(type, request.invoiceNumber))
    );
  });
}

export function getIssueDate(invoice: ServiceRequest) {
  return new Date(invoice.delivery?.deliveredAt ?? invoice.createdAt);
}

export function sumAmounts(requests: ServiceRequest[]) {
  return requests.reduce((total, request) => total + (request.amount ?? 0), 0);
}

export function getDeclaredAmount(
  requests: ServiceRequest[],
  document: string,
  year: number,
) {
  // A lista vem da mais recente para a mais antiga.
  return requests.find(
    (request) =>
      request.clientDocument === document &&
      request.referenceYear === year &&
      findService(request.serviceName)?.id === "declaracao-anual",
  )?.amount;
}
