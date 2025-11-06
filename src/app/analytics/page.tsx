import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { MainSidebar } from "@/components/dashboard/main-sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ElectricityChart } from "@/components/dashboard/electricity-chart";
import { WasteHeatChart } from "@/components/dashboard/waste-heat-chart";
import { getDashboardData } from "@/lib/data";

export default async function AnalyticsPage() {
  const data = await getDashboardData();
  return (
    <SidebarProvider>
      <Sidebar>
        <MainSidebar />
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Electricity Generation Trend</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ElectricityChart data={data.electricity.timeSeries} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Waste Heat Recovery Trend</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <WasteHeatChart data={data.wasteHeat.timeSeries} />
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
