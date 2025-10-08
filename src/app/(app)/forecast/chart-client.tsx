"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts";

const chartData = [
  { date: "May 1", mood: 7, energy: 5 },
  { date: "May 2", mood: 6, energy: 6 },
  { date: "May 3", mood: 8, energy: 7 },
  { date: "May 4", mood: 5, energy: 4 },
  { date: "May 5", mood: 7, energy: 6 },
  { date: "May 6", mood: 8, energy: 8 },
  { date: "May 7", mood: 7, energy: 7 },
];

const chartConfig = {
  mood: {
    label: "Mood",
    color: "hsl(var(--chart-1))",
  },
  energy: {
    label: "Energy",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function ForecastChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis domain={[0, 10]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="mood"
          type="monotone"
          stroke="var(--color-mood)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="energy"
          type="monotone"
          stroke="var(--color-energy)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}