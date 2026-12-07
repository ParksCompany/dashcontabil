"use client";

import { useSyncExternalStore } from "react";

import { getProfile, subscribeProfile } from "@/app/lib/profile/store";

// undefined enquanto carrega; null quando ainda não há cadastro.
export function useProfile() {
  return useSyncExternalStore(subscribeProfile, getProfile, () => undefined);
}
