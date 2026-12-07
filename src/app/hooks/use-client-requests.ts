"use client";

import { useProfile } from "@/app/hooks/use-profile";
import { useRequests } from "@/app/hooks/use-requests";

// Apenas as solicitações do cliente cadastrado; null enquanto carrega.
export function useClientRequests() {
  const requests = useRequests();
  const profile = useProfile();

  if (!requests || profile === undefined) return null;

  return requests.filter(
    (request) => request.clientDocument === profile?.document,
  );
}
