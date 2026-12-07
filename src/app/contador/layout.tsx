import { AppShell } from "@/app/components/layout/app-shell";

export default function AccountantLayout({
  children,
}: LayoutProps<"/contador">) {
  return <AppShell role="contador">{children}</AppShell>;
}
