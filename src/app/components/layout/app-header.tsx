"use client";

import { usePathname } from "next/navigation";

import { navigation, type Role } from "@/app/components/layout/navigation";
import { Separator } from "@/app/components/ui/separator";
import { SidebarTrigger } from "@/app/components/ui/sidebar";

export function AppHeader({ role }: { role: Role }) {
  const pathname = usePathname();
  const { label, items } = navigation[role];
  const current = items.find((item) => item.href === pathname);

  return (
    <header className="sticky top-0 z-20 flex print:hidden h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md">
      <SidebarTrigger />
      <Separator orientation="vertical" className="my-4" />
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm text-muted-foreground/50">/</span>
      <span className="truncate text-sm font-medium">{current?.title}</span>
    </header>
  );
}
