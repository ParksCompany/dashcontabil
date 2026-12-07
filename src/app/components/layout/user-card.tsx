"use client";

import Link from "next/link";

import type { Role } from "@/app/components/layout/navigation";
import { useProfile } from "@/app/hooks/use-profile";


export function UserCard({ role }: { role: Role }) {
  const profile = useProfile();
  const name =
    role === "contador"
      ? "Contador de demonstração"
      : (profile?.name ?? "Fazer cadastro");
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <Link
      href={role === "cliente" ? "/cliente/cadastro" : "/contador"}
      className="flex items-center gap-3 rounded-xl bg-sidebar-accent/60 p-3 transition-colors hover:bg-sidebar-accent"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-white">
        {initials}
      </span>
      <span className="truncate text-xs">{name}</span>
    </Link>
  );
}
