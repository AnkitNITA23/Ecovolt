"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertCircle,
  TriangleAlert,
  Info,
  type LucideIcon,
} from "lucide-react";
import { getAlerts, type SystemAlert } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const alertConfig: Record<
  SystemAlert["severity"],
  { icon: LucideIcon; color: string; badgeVariant: "destructive" | "secondary" | "default" }
> = {
  critical: { icon: AlertCircle, color: "text-destructive", badgeVariant: "destructive" },
  warning: { icon: TriangleAlert, color: "text-yellow-500", badgeVariant: "secondary" },
  info: { icon: Info, color: "text-primary", badgeVariant: "default"},
};

export function SystemAlerts() {
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const newAlerts = await getAlerts();
      setAlerts(newAlerts);
    };

    fetchData();
    const interval = setInterval(fetchData, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);
  
  if (alerts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-4">
            <Info className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">All Systems Nominal</h3>
        <p className="text-sm text-muted-foreground">No active alerts to display at the moment.</p>
      </div>
    );
  }


  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Severity</TableHead>
          <TableHead>Message</TableHead>
          <TableHead className="text-right">Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {alerts.map((alert) => {
          const { icon: Icon, color, badgeVariant } = alertConfig[alert.severity];
          return (
            <TableRow key={alert.id}>
              <TableCell>
                <Badge variant={badgeVariant} className="capitalize">
                    <Icon className={`mr-2 h-4 w-4 ${color}`} />
                    {alert.severity}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{alert.message}</TableCell>
              <TableCell className="text-right text-muted-foreground">
                {alert.timestamp}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
