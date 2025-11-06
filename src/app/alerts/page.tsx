import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { MainSidebar } from "@/components/dashboard/main-sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SystemAlerts } from "@/components/dashboard/system-alerts";

export default function AlertsPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <MainSidebar />
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <h1 className="text-2xl font-bold tracking-tight">Alerts</h1>
          <Card>
            <CardHeader>
              <CardTitle>All System Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <SystemAlerts />
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
