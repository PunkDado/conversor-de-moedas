
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"

const chartData = [
  { date: "2024-01-15", rate: 5.12 },
  { date: "2024-02-15", rate: 5.08 },
  { date: "2024-03-15", rate: 5.15 },
  { date: "2024-04-15", rate: 5.21 },
  { date: "2024-05-15", rate: 5.18 },
  { date: "2024-06-15", rate: 5.25 },
  { date: "2024-07-15", rate: 5.30 },
  { date: "2024-08-15", rate: 5.33 },
];

const chartConfig = {
  rate: {
    label: "Taxa (BRL)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function RateHistoryChart() {
  return (
    <Card className="w-full shadow-lg h-full">
      <CardHeader>
        <CardTitle>Histórico de Taxas</CardTitle>
        <CardDescription>Taxa de câmbio USD para BRL nos últimos meses.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 5,
                right: 10,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))"/>
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `R$${value.toFixed(2)}`}
                domain={['dataMin - 0.05', 'dataMax + 0.05']}
              />
              <ChartTooltip
                cursor={true}
                content={
                    <ChartTooltipContent
                        labelClassName="font-bold"
                        indicator="dot"
                        formatter={(value, name, props) => {
                            return (
                                <div className="flex flex-col items-start">
                                    <span className="text-sm text-muted-foreground">{props.payload.date}</span>
                                    <span className="font-bold text-foreground">R$ {Number(value).toFixed(2)}</span>
                                </div>
                            )
                        }}
                    />
                }
                wrapperClassName="rounded-lg border bg-card/95 backdrop-blur-sm"
              />
              <Line
                dataKey="rate"
                type="monotone"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{
                  r: 4,
                  strokeWidth: 2,
                  fill: "hsl(var(--background))",
                  stroke: "hsl(var(--primary))"
                }}
                activeDot={{
                  r: 6,
                  strokeWidth: 2,
                  fill: "hsl(var(--primary))",
                  stroke: "hsl(var(--background))"
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
