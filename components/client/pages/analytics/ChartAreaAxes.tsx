"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "January", received: 5000, sent: 3000 },
  { month: "February", received: 10000, sent: 8000 },
  { month: "March", received: 7000, sent: 12000 },
  { month: "April", received: 15000, sent: 14000 },
  { month: "May", received: 12000, sent: 18000 },
  { month: "June", received: 18000, sent: 22000 },
  { month: "July", received: 16000, sent: 20000 },
]

const chartConfig = {
  received: {
    label: "Reviews Received",
    color: "#36B22F",
  },
  sent: {
    label: "Requests Sent",
    color: "#FAD33E",
  },
} satisfies ChartConfig

// Simple cursor - only vertical dashed line
const CustomCursor = (props: any) => {
  const { points, width, height } = props
  
  if (!points || points.length === 0) return null
  
  const x = points[0].x
  
  return (
    <line
      x1={x}
      y1={0}
      x2={x}
      y2={height}
      stroke="#4B5563"
      strokeWidth={1}
      strokeDasharray="3 3"
    />
  )
}

// Custom active dot for received - responsive size
const CustomReceivedDot = (props: any) => {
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
        className="sm:r-[7]"
      />
    </g>
  )
}

// Custom active dot for sent - responsive size
const CustomSentDot = (props: any) => {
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
        className="sm:r-[7]"
      />
    </g>
  )
}

// Custom tooltip component - responsive but keeps desktop design
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || payload.length === 0) return null
  
  return (
    <div className="bg-[#1A1B1E] rounded-lg p-3 drop-shadow-[0_8px_44px_rgba(15,12,11,1)]">
      <p className="text-slate-300 font-medium text-sm mb-2">{label}</p>
      <div className="space-y-1">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rotate-45" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-400 text-xs">
                {entry.dataKey === 'received' ? 'Received' : 'Sent'}:
              </span>
            </div>
            <span className="text-white font-medium text-sm">
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ChartAreaAxes() {
  return (
    <div className="space-y-4">
      {/* Legend - keep original design but make responsive */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="text-slate-300 text-sm font-medium">Reviews Received</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="text-slate-300 text-sm font-medium">Requests Sent</span>
        </div>
      </div>

      {/* Chart container - responsive height but keeps desktop height */}
      <ChartContainer config={chartConfig} className="h-64 sm:h-72 md:h-80 w-full">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{
            left: -10,
            right: 0,
            top: 10,
            bottom: 0,
          }}
        >
          <CartesianGrid vertical={true} horizontal={false} stroke="#334155" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            tickFormatter={(value) => value.slice(0, 3)}
            stroke="#64748B"
            fontSize={12}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            domain={[0, 25000]}
            ticks={[5000, 10000, 20000, 30000]}
            tickFormatter={(value) => {
              if (value >= 1000) {
                return `${value / 1000}k`
              }
              return value
            }}
            stroke="#64748B"
            fontSize={12}
          />
          <ChartTooltip 
            cursor={<CustomCursor />}
            content={<CustomTooltip />}
            allowEscapeViewBox={{ x: false, y: false }}
          />
          {/* Received line with custom dot - keep original strokeWidth */}
          <Area 
            dataKey="received" 
            type="natural" 
            fill="transparent" 
            stroke="#36B22F" 
            strokeWidth={2.5}
            activeDot={<CustomReceivedDot />}
          />
          {/* Sent line with custom dot - keep original strokeWidth */}
          <Area 
            dataKey="sent" 
            type="natural" 
            fill="transparent" 
            stroke="#FAD33E" 
            strokeWidth={2.5}
            activeDot={<CustomSentDot />}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}