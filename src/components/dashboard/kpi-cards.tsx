"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Zap, BatteryCharging, Gauge, Flame, TrendingUp, TrendingDown } from "lucide-react";
import { getKpiData, type KpiData } from "@/lib/data";

export function KpiCards() {
  const [data, setData] = useState<KpiData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const kpiData = await getKpiData();
      setData(kpiData);
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); 

    return () => clearInterval(interval);
  }, []);

  const kpis = [
    {
      title: "Power Generated",
      value: data ? `${data.power.toFixed(2)} W` : "...",
      icon: Zap,
      trend: data ? data.powerTrend : 0,
      description: "vs last hour",
    },
    {
      title: "Battery Level",
      value: data ? `${data.battery.toFixed(0)}%` : "...",
      icon: BatteryCharging,
      trend: data ? data.batteryTrend : 0,
      description: "vs last charge",
    },
    {
      title: "Efficiency",
      value: data ? `${data.efficiency.toFixed(1)}%` : "...",
      icon: Gauge,
      trend: data ? data.efficiencyTrend : 0,
      description: "vs last hour",
    },
    {
      title: "Heat Recovered",
      value: data ? `${data.heat.toFixed(2)} kWh` : "...",
      icon: Flame,
      trend: data ? data.heatTrend : 0,
      description: "total today",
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
            <kpi.icon className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <span
                className={`flex items-center gap-1 font-medium ${
                  kpi.trend >= 0 ? "text-green-600" : "text-destructive"
                }`}
              >
                {kpi.trend >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {kpi.trend.toFixed(1)}%
              </span>
              <span className="ml-2">{kpi.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
