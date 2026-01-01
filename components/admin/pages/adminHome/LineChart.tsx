"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import CalenderIcon from "@/components/Icons/ClientDashboardIcon/analytics/CalenderIcon"

const chartData = [
  { month: "Jan", retention: 186, churn: 80 },
  { month: "Feb", retention: 305, churn: 200 },
  { month: "Mar", retention: 237, churn: 120 },
  { month: "Apr", retention: 73, churn: 190 },
  { month: "May", retention: 209, churn: 130 },
  { month: "Jun", retention: 214, churn: 140 },
  { month: "Jul", retention: 280, churn: 180 },
]

const chartConfig = {
  retention: {
    label: "Retention",
    color: "#885FF7",
  },
  churn: {
    label: "Churn",
    color: "#FA9449",
  },
} satisfies ChartConfig

// Custom active dot for both lines
const CustomActiveDot = (props: any) => {
  const { cx, cy } = props
  
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={7}
        fill="#111827"
        stroke="white"
        strokeWidth={2}
      />
    </g>
  )
}

// Format number to percentage
const formatToPercent = (value: number) => {
  const percentage = Math.round((value / 400) * 100)
  return `${percentage}%`
}

// Custom tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || payload.length === 0) return null
  
  return (
    <div className="bg-[#2D2D2D] rounded-lg px-3 py-2.5 drop-shadow-[0_8px_44px_rgba(15,12,11,1)] min-w-[180px]">
      {/* Title */}
      <div className="mb-2">
        <p className="text-white text-xs font-medium">Retention & Churn</p>
      </div>
      
      {/* Content */}
      <div className="space-y-2">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-[#909296] text-xs">
                {entry.dataKey === 'retention' ? 'Retention' : 'Churn'}:
              </span>
            </div>
            <div className="text-white font-semibold text-xs">
              {entry.value}
            </div>
          </div>
        ))}
        <div className="pt-2 border-t border-[#383A3F] text-[#909296] text-xs">
          {label} 2024
        </div>
      </div>
    </div>
  )
}

export function ChartLineMultiple() {
  // Find max value for scaling
  const maxValue = Math.max(...chartData.map(d => Math.max(d.retention, d.churn)))
  
  return (
    <div className="space-y-4 border border-[#383A3F] p-4 rounded-[12px] mt-4">
      {/* Header */}
      <div className="flex items-center justify-between px-0">
        <div className="px-0">
          <h2 className="text-white text-xl font-semibold">
            Retention & Churn Analysis
          </h2>
        </div>
        <button className="py-1.5 px-3 flex items-center gap-2 border border-[#323B49] rounded-sm cursor-pointer text-xs text-[#fff]">
          This month
          <CalenderIcon />
        </button>
      </div>
      
      {/* Updated Legend for Retention & Churn */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#885FF7]" />
          <span className="text-slate-300 text-sm font-medium">Retention</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FA9449]" />
          <span className="text-slate-300 text-sm font-medium">Churn</span>
        </div>
      </div>

      {/* Chart container */}
      <div className="px-0 w-full">
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            height={400}
            width={0}
            margin={{
              top: 16,
              right: 16,
              left: 16,
              bottom: 16,
            }}
          >
            <CartesianGrid 
              vertical={false} 
              stroke="#383A3F"
              strokeDasharray="0"
            />
            <XAxis
              dataKey="month"
              tickLine={true}
              axisLine={true}
              tickMargin={12}
              stroke="#383A3F"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              padding={{ left: 0, right: 0 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              domain={[0, 400]} // Max value for percentage calculation
              ticks={[0, 100, 200, 300, 400]}
              stroke="transparent"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickCount={5}
              tickFormatter={(value) => `${Math.round((value / 400) * 100)}%`}
            />
            <ChartTooltip 
              content={<CustomTooltip />}
              allowEscapeViewBox={{ x: false, y: false }}
            />
            <Line
              dataKey="retention"
              type="monotone"
              stroke="#885FF7"
              strokeWidth={2}
              dot={false}
              activeDot={<CustomActiveDot />}
            />
            <Line
              dataKey="churn"
              type="monotone"
              stroke="#FA9449"
              strokeWidth={2}
              dot={false}
              activeDot={<CustomActiveDot />}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  )
}