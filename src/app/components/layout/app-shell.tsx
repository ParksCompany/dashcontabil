import { AppHeader } from "@/app/components/layout/app-header";
import { AppSidebar } from "@/app/components/layout/app-sidebar";
import type { Role } from "@/app/components/layout/navigation";
import { SidebarInset, SidebarProvider } from "@/app/components/ui/sidebar";

export function AppShell({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar role={role} />
      <SidebarInset>
        <AppHeader role={role} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
