"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import CalenderIcon from "@/components/Icons/ClientDashboardIcon/analytics/CalenderIcon"

const chartData = [
  { month: "Jan", revenue: 186 },
  { month: "Feb", revenue: 305 },
  { month: "Mar", revenue: 237 },
  { month: "Apr", revenue: 73 },
  { month: "May", revenue: 209 },
  { month: "Jun", revenue: 214 },
  { month: "Jul", revenue: 320 },
  { month: "Aug", revenue: 280 },
  { month: "Sep", revenue: 190 },
  { month: "Oct", revenue: 260 },
  { month: "Nov", revenue: 180 },
  { month: "Dec", revenue: 400 },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "#FB944A",
  },
} satisfies ChartConfig

// Custom active dot - EXACTLY like the example component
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

// Format number to k format (1,000 = 1k, 4,500 = 4.5k)
const formatToK = (value: number) => {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`.replace('.0k', 'k')
  }
  return value.toString()
}

// Custom tooltip with Total Revenue title
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || payload.length === 0) return null
  
  const revenueValue = payload[0]?.value || 0
  
  return (
    <div className="bg-[#2D2D2D] rounded-lg px-3 py-2.5 drop-shadow-[0_8px_44px_rgba(15,12,11,1)] min-w-[180px]">
      {/* Title: Total Revenue */}
      <div className="mb-2">
        <p className="text-white text-xs  font-medium ">Total Revenue</p>
      </div>
      
      {/* Bottom section with date and amount */}
      <div className="flex items-center justify-between  ">
        {/* Date on left side */}
        <div className="text-[#909296] text-xs ">
          {label} 2024
        </div>
        
        {/* Amount on right side in k format */}
        <div className="text-[#FA9449] font-semibold text-xs">
          ${formatToK(revenueValue)} K
        </div>
      </div>
    </div>
  )
}

export function ChartAreaAxes() {
  return (
    <div className="space-y-4 border border-[#383A3F] p-4 rounded-[12px] mt-4">
      {/* Header with 16px spacing */}
      <div className="flex items-center justify-between px-0">
        <div className="px-0">
          <p className="text-sm text-[#909296]">Revenue Growth</p>
          <h2 className="text-white text-base font-semibold">
           +8%
          </h2>
        </div>
        <button className="py-1.5 px-3 flex items-center gap-2 border border-[#323B49] rounded-sm cursor-pointer text-xs text-[#fff]">
          This month
          <CalenderIcon />
        </button>
      </div>

      {/* Chart container with expanded padding */}
      <div className="px-0 w-full">
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            height={400}
            width={0}
            margin={{
              top: 16,
              right: 0,
              left: -10,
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
              domain={[0, 500]}
              ticks={[0, 100, 200, 300, 400, 500]}
              stroke="transparent"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickCount={6}
              tickFormatter={(value) => `${formatToK(value)}`}
            />
            <ChartTooltip 
              content={<CustomTooltip />}
              allowEscapeViewBox={{ x: false, y: false }}
            />
            <Area
              dataKey="revenue"
              type="natural"
              fill="url(#areaGradient)"
              stroke="#FB944A"
              strokeWidth={2}
              activeDot={<CustomActiveDot />}
            />
            
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="18.27%" stopColor="#FB944A" stopOpacity={0.12}/>
                <stop offset="100%" stopColor="#F69148" stopOpacity={0}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ChartContainer>
      </div>
    </div>
  )
}