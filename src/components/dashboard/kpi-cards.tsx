"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Zap, BatteryCharging, Gauge, Flame } from "lucide-react";
import { getKpiData, type KpiData } from "@/lib/data";

export function KpiCards() {
  const [data, setData] = useState<KpiData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const kpiData = await getKpiData();
      setData(kpiData);
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const kpis = [
    {
      title: "Power Generated",
      value: data ? `${data.power.toFixed(2)} W` : "...",
      icon: Zap,
      description:
        data && data.powerTrend >= 0
          ? `+${data.powerTrend.toFixed(1)}%`
          : `${data?.powerTrend.toFixed(1)}%`,
      color:
        data && data.powerTrend >= 0
          ? "text-accent-foreground"
          : "text-destructive",
      bgColor:
        data && data.powerTrend >= 0 ? "bg-accent" : "bg-destructive/20",
    },
    {
      title: "Battery Level",
      value: data ? `${data.battery.toFixed(0)}%` : "...",
      icon: BatteryCharging,
      description:
        data && data.batteryTrend >= 0
          ? `+${data.batteryTrend.toFixed(1)}%`
          : `${data?.batteryTrend.toFixed(1)}%`,
       color:
        data && data.batteryTrend >= 0
          ? "text-accent-foreground"
          : "text-destructive",
      bgColor:
        data && data.batteryTrend >= 0 ? "bg-accent" : "bg-destructive/20",
    },
    {
      title: "Efficiency",
      value: data ? `${data.efficiency.toFixed(1)}%` : "...",
      icon: Gauge,
      description:
        data && data.efficiencyTrend >= 0
          ? `+${data.efficiencyTrend.toFixed(1)}%`
          : `${data?.efficiencyTrend.toFixed(1)}%`,
      color:
        data && data.efficiencyTrend >= 0
          ? "text-accent-foreground"
          : "text-destructive",
      bgColor:
        data && data.efficiencyTrend >= 0 ? "bg-accent" : "bg-destructive/20",
    },
    {
      title: "Heat Recovered",
      value: data ? `${data.heat.toFixed(2)} kWh` : "...",
      icon: Flame,
      description:
        data && data.heatTrend >= 0
          ? `+${data.heatTrend.toFixed(1)}%`
          : `${data?.heatTrend.toFixed(1)}%`,
      color:
        data && data.heatTrend >= 0
          ? "text-accent-foreground"
          : "text-destructive",
      bgColor:
        data && data.heatTrend >= 0 ? "bg-accent" : "bg-destructive/20",
    },
  ];

  return (
    <>
      {kpis.map((kpi) => (
        <Card
          key={kpi.title}
          className="transition-transform hover:-translate-y-1"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
            <kpi.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <p
              className={`text-xs text-muted-foreground inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${kpi.bgColor} ${kpi.color}`}
            >
              {kpi.description} vs last hour
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
