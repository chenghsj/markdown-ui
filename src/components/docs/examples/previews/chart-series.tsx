import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const data = [
  { month: "Jan", notes: 24, reviews: 12 },
  { month: "Feb", notes: 38, reviews: 27 },
  { month: "Mar", notes: 31, reviews: 35 },
  { month: "Apr", notes: 52, reviews: 41 },
];
const config = {
  notes: { label: "Notes", color: "var(--chart-1)" },
  reviews: { label: "Reviews", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartSeriesPreview() {
  return (
    <ChartContainer config={config} className="h-[260px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip
          content={
            <ChartTooltipContent
              indicator="dashed"
              labelFormatter={(label) => `Reading activity · ${label}`}
              formatter={(value, name) => (
                <span className="flex flex-1 justify-between gap-4">
                  <span>{name === "notes" ? "Notes" : "Reviews"}</span>
                  <strong>{String(value)} entries</strong>
                </span>
              )}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="notes" fill="var(--color-notes)" radius={0} />
        <Bar dataKey="reviews" fill="var(--color-reviews)" radius={0} />
      </BarChart>
    </ChartContainer>
  );
}
