import { AppShell } from "@/app/components/layout/app-shell";

export default function ClientLayout({ children }: LayoutProps<"/cliente">) {
  return <AppShell role="cliente">{children}</AppShell>;
}
