"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

type ElectricityDataPoint = {
  time: string;
  power: number;
};

interface ElectricityChartProps {
  data: ElectricityDataPoint[];
}

const chartConfig = {
  power: {
    label: "Power (W)",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function ElectricityChart({ data }: ElectricityChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value, index) => {
            if (index % 120 === 0) {
              return value.slice(0, 5);
            }
            return "";
          }}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <defs>
          <linearGradient id="fillPower" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-power)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-power)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="power"
          type="natural"
          fill="url(#fillPower)"
          stroke="var(--color-power)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
