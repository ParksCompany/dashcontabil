import type { ServiceRequest } from "@/app/lib/requests/types";

// Prazo combinado de atendimento.
export const DEADLINE_HOURS = 48;

export function getDeadline(request: ServiceRequest) {
  return new Date(
    new Date(request.createdAt).getTime() + DEADLINE_HOURS * 3_600_000,
  );
}

export function isOverdue(request: ServiceRequest) {
  return request.status !== "concluida" && getDeadline(request) < new Date();
}
