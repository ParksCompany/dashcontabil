import { AppSidebar } from "@/app/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/app/components/ui/sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
