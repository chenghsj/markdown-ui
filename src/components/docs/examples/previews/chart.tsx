import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const data = [
  { month: "Jan", notes: 24 },
  { month: "Feb", notes: 38 },
  { month: "Mar", notes: 31 },
  { month: "Apr", notes: 52 },
];
const config = {
  notes: { label: "Notes", color: "var(--chart-1)" },
} satisfies ChartConfig;

export default function Preview() {
  return (
    <ChartContainer config={config} className="h-[220px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="notes" fill="var(--color-notes)" radius={0} />
      </BarChart>
    </ChartContainer>
  );
}
