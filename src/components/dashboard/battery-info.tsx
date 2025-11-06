"use client";

import type { ComponentProps } from "react";
import { Line, LineChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";

type BatteryDataPoint = {
  time: string;
  voltage: number;
  current: number;
};

interface BatteryInfoProps {
  percentage: number;
  voltage: number;
  current: number;
  timeSeries: BatteryDataPoint[];
}

const chartConfig = {
  voltage: {
    label: "Voltage (V)",
    color: "hsl(var(--chart-1))",
  },
  current: {
    label: "Current (A)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function BatteryInfo({
  percentage,
  voltage,
  current,
  timeSeries,
}: BatteryInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between mb-1">
          <p className="text-sm font-medium text-muted-foreground">
            Charge Level
          </p>
          <p className="text-sm font-bold">{percentage}%</p>
        </div>
        <Progress value={percentage} aria-label={`${percentage}% charged`} />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="rounded-lg border p-3">
          <p className="text-muted-foreground">Voltage</p>
          <p className="text-lg font-bold">{voltage.toFixed(2)} V</p>
        </div>
        <div className="rounded-lg border p-3">
          <p className="text-muted-foreground">Current</p>
          <p className="text-lg font-bold">{current.toFixed(2)} A</p>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Historical Trend (Last 24h)
        </p>
        <ChartContainer config={chartConfig} className="h-[150px] w-full">
          <LineChart
            accessibilityLayer
            data={timeSeries}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 5)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Line
              dataKey="voltage"
              type="natural"
              stroke="var(--color-voltage)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="current"
              type="natural"
              stroke="var(--color-current)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  );
}
