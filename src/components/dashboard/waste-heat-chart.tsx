"use client";

import { Line, LineChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

type WasteHeatDataPoint = {
  time: string;
  tempIn: number;
  tempOut: number;
};

interface WasteHeatChartProps {
  data: WasteHeatDataPoint[];
}

const chartConfig = {
  tempIn: {
    label: "Temp In (°C)",
    color: "hsl(var(--chart-3))",
  },
  tempOut: {
    label: "Temp Out (°C)",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function WasteHeatChart({ data }: WasteHeatChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <LineChart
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
          content={<ChartTooltipContent indicator="line" />}
        />
        <Line
          dataKey="tempIn"
          type="natural"
          stroke="var(--color-tempIn)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="tempOut"
          type="natural"
          stroke="var(--color-tempOut)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
