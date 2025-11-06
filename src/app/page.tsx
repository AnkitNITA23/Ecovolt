import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { MainSidebar } from "@/components/dashboard/main-sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { getDashboardData } from "@/lib/data";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { ElectricityChart } from "@/components/dashboard/electricity-chart";
import { BatteryInfo } from "@/components/dashboard/battery-info";
import { WasteHeatChart } from "@/components/dashboard/waste-heat-chart";
import { SystemAlerts } from "@/components/dashboard/system-alerts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <SidebarProvider>
      <Sidebar>
        <MainSidebar />
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KpiCards />
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
            <Card className="col-span-1 lg:col-span-4">
              <CardHeader>
                <CardTitle>Electricity Generation</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ElectricityChart data={data.electricity.timeSeries} />
              </CardContent>
            </Card>
            <Card className="col-span-1 lg:col-span-3">
               <CardHeader>
                <CardTitle>Battery Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <BatteryInfo
                  current={data.battery.current}
                  voltage={data.battery.voltage}
                  percentage={data.battery.percentage}
                  timeSeries={data.battery.timeSeries}
                />
              </CardContent>
            </Card>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
             <Card>
              <CardHeader>
                <CardTitle>Waste Heat Recovery Analysis</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <WasteHeatChart data={data.wasteHeat.timeSeries} />
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <SystemAlerts />
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
