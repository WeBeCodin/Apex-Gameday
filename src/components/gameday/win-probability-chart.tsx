"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { time: "0'", team1: 50, team2: 50 },
  { time: "15'", team1: 55, team2: 45 },
  { time: "30'", team1: 48, team2: 52 },
  { time: "45'", team1: 60, team2: 40 },
  { time: "60'", team1: 75, team2: 25 },
]

const chartConfig = {
  team1: {
    label: "Gridiron Goats",
    color: "hsl(var(--primary))",
  },
  team2: {
    label: "Touchdown Titans",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function WinProbabilityChart() {
  return (
    <div className="w-full">
        <p className="text-sm font-medium text-center mb-2">Win Probability</p>
        <ChartContainer config={chartConfig} className="h-[150px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
            />
            <YAxis
                domain={[0, 100]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" hideLabel />}
            />
            <Line
              dataKey="team1"
              type="monotone"
              stroke="var(--color-team1)"
              strokeWidth={3}
              dot={false}
            />
            <Line
              dataKey="team2"
              type="monotone"
              stroke="var(--color-team2)"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
    </div>
  )
}
