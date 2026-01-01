"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart" 
import StarIcon from "@/components/Icons/ClientDashboardIcon/Home/StarIcon"
const chartData = [
  { rating: "1 Star", count: 20 },
  { rating: "2 Star", count: 40 },
  { rating: "3 Star", count: 65 },
  { rating: "4 Star", count: 80 },
  { rating: "5 Star", count: 100 },
]

const chartConfig = {
  count: {
    label: "Reviews",
    color: "#7086FD",
  },
} satisfies ChartConfig

export function BarChartDefault() {
  return (
    <Card className="bg-transparent border-none pt-0 mt-14">
      <CardContent className="p-0">
        <ChartContainer config={chartConfig}>
          <BarChart 
            data={chartData}
            margin={{ top: 20, right: 0, left: -20, bottom: 5 }}
            width={500}
            height={300}
          >
            {/* Custom dashed grid for both axes */}
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#383a3f"
              vertical={true}
              horizontal={true}
              
            />
            
            {/* X Axis - Star Ratings */}
            <XAxis
              dataKey="rating"
                axisLine={{ stroke: '#383a3f', strokeWidth: 2 }}
              // axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
              tickMargin={10}
               width={0}
            />
            
            {/* Y Axis - Values */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#000', fontSize: 12 }}
              ticks={[0, 20, 40, 60, 80, 100]}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}`}
            />
            
            <ChartTooltip
            // cursor={false}
              content={<ChartTooltipContent   />}
            
            />
            
            {/* Bars with #7086FD color */}
            <Bar 
              dataKey="count" 
              fill="#7086FD"
              // radius={}
              barSize={50}
            //  activeBar={{ stroke: '#fe964a', strokeWidth: 20 }}
            />
          </BarChart>
        </ChartContainer>
        {/* footer section */}
   
<div className="flex items-center justify-between mt-7 px-4">
  {chartData.map((item, index) => (
    <div key={index} className="flex items-center gap-1">
      <StarIcon />
      <p className="text-xs text-[#909296] font-medium">
        {item.rating} ({item.count})
      </p>
    </div>
  ))}
</div>
      </CardContent>
    </Card>
  )
}