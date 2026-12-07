export type RequestStatus = "aberta" | "em_andamento" | "concluida";

export type ServiceRequest = {
  id: string;
  serviceName: string;
  clientName: string;
  clientDocument?: string;
  clientPhone?: string;
  // Valor da nota ou faturamento declarado, em reais.
  amount?: number;
  // Número da nota emitida (entrega) ou da nota a cancelar (pedido).
  invoiceNumber?: string;
  referenceYear?: number;
  details: { label: string; value: string }[];
  status: RequestStatus;
  createdAt: string;
  startedAt?: string;
  delivery?: {
    message: string;
    fileName?: string;
    deliveredAt: string;
  };
};

export const statusLabels: Record<RequestStatus, string> = {
  aberta: "Aberta",
  em_andamento: "Em andamento",
  concluida: "Concluída",
};
