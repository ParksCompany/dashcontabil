"use client";

import { useSyncExternalStore } from "react";

import { getRequests, subscribe } from "@/app/lib/requests/store";

// Retorna null no servidor, enquanto os dados do navegador não foram lidos.
export function useRequests() {
  return useSyncExternalStore(subscribe, getRequests, () => null);
}
