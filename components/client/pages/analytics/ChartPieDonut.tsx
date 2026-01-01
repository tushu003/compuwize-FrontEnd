"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { platform: "Facebook", value: 25, fill: "#FE964A" },
  { platform: "Google", value: 80, fill: "#8C62FF" },
]

const chartConfig = {
  value: {
    label: "Value",
  },
  google: {
    label: "Google",
    color: "#8C62FF",
  },
  facebook: {
    label: "Facebook",
    color: "#FE964A",
  },
} satisfies ChartConfig

export function ChartPieDonut() {
  const totalValue = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.value, 0)
  }, [])

  return (
    <Card className="flex flex-col shadow-none bg-transparent border-none py-0">
      {/* Empty CardHeader - Both title and dropdown removed */}
      <CardHeader className="pb-0" />
      
      <CardContent className="flex-1  p-0 m-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[312px] relative  my-0 py-0"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="platform"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={5}
              cornerRadius={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <>
                        <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
                          <feDropShadow dx="0" dy="2" stdDeviation="15" floodColor="rgba(0,0,0,0.6)" floodOpacity="0.3"/>
                        </filter>
                        
                        <circle
                          cx={viewBox.cx}
                          cy={viewBox.cy}
                          r={65}
                          fill="#1F2937"
                          stroke="rgba(0,0,0,0.05)"
                          strokeWidth="1"
                          filter="url(#dropShadow)"
                        />
                        
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-[#fff] text-2xl  font-bold"
                          >
                            {totalValue.toLocaleString()}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className=" fill-[#A0AEC0] text-xs   "
                          >
                            Total Reviews
                          </tspan>
                        </text>
                      </>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Custom Legend */}
        <div className="  space-y-4">
          {chartData.map((item) => (
            <div key={item.platform} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-3 h-3 rounded-sm"
                  style={{ 
                    backgroundColor: item.fill,
                  }}
                ></div>
                <span className="text-sm font-medium text-[#fff]">
                  {item.platform}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#fff]">
                  {item.value}
                </span>
              
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}