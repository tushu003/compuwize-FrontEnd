"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import CalenderIcon from "@/components/Icons/ClientDashboardIcon/analytics/CalenderIcon"

const chartData = [
  { month: "Jan", active: 186, trail: 120, cancel: 80 },
  { month: "Feb", active: 305, trail: 200, cancel: 150 },
  { month: "Mar", active: 237, trail: 180, cancel: 100 },
  { month: "Apr", active: 173, trail: 190, cancel: 130 },
  { month: "May", active: 209, trail: 160, cancel: 110 },
  { month: "Jun", active: 214, trail: 140, cancel: 90 },
  { month: "Jul", active: 280, trail: 220, cancel: 180 },
]

const chartConfig = {
  active: {
    label: "Active",
    color: "#7D52F4",
  },
  trail: {
    label: "Trail",
    color: "#FA9449",
  },
  cancel: {
    label: "Cancel",
    color: "#BFBFBF",
  },
} satisfies ChartConfig

// Calculate total for each month to get max value
const totals = chartData.map(d => d.active + d.trail + d.cancel)
const maxValue = Math.max(...totals)

// Custom tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || payload.length === 0) return null
  
  // Calculate total for this month
  const monthTotal = payload.reduce((sum: number, entry: any) => sum + entry.value, 0)
  
  return (
    <div className="bg-[#2D2D2D] rounded-lg px-3 py-2.5 drop-shadow-[0_8px_44px_rgba(15,12,11,1)] min-w-[180px]">
      {/* Title */}
      <div className="mb-2">
        <p className="text-white text-xs font-medium">Subscription Status</p>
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
                {entry.dataKey === 'active' ? 'Active' : 
                 entry.dataKey === 'trail' ? 'Trail' : 'Cancel'}:
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-white font-semibold text-xs">{entry.value}</span>
              <span className="text-[#909296] text-xs">
                ({Math.round((entry.value / monthTotal) * 100)}%)
              </span>
            </div>
          </div>
        ))}
        <div className="pt-2 border-t border-[#383A3F]">
          <div className="flex justify-between text-[#909296] text-xs">
            <span>Total: {monthTotal}</span>
            <span>{label} 2024</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ChartBarStacked() {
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
            {/* Custom Legend */}
      <div className="flex flex-wrap items-center   gap-6  ">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#7D52F4]" />
          <span className="text-[#909296] text-sm font-medium">Active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FA9449]" />
          <span className="text-[#909296] text-sm font-medium">Trail</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#BFBFBF]" />
          <span className="text-[#909296] text-sm font-medium">Cancel</span>
        </div>
      </div>

      {/* Chart container */}
      <div className="px-0 w-full">
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            height={300}
            width={0}
            margin={{
              top: 16,
              right: 16,
              left: 16,
              bottom: 16,
            }}
            barSize={13} // Each bar width 13px
          >
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={true}
              tickMargin={12}
              stroke="#383A3F"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              domain={[0, maxValue]}
              stroke="transparent"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickCount={5}
              ticks={[0, maxValue * 0.25, maxValue * 0.5, maxValue * 0.75, maxValue]}
              tickFormatter={(value) => {
                const percentage = Math.round((value / maxValue) * 100)
                return `${percentage}%`
              }}
            />
            <ChartTooltip 
              content={<CustomTooltip />}
              allowEscapeViewBox={{ x: false, y: false }}
            />
            {/* Active bar - rounded top AND bottom */}
            <Bar
              dataKey="active"
              stackId="a"
              fill="#7D52F4"
              radius={[9, 9, 9, 9]} // All corners rounded 9px
            />
            {/* Trail bar - rounded top AND bottom */}
            <Bar
              dataKey="trail"
              stackId="a"
              fill="#FA9449"
              radius={[9, 9, 9, 9]} // All corners rounded 9px
            />
            {/* Cancel bar - rounded top AND bottom */}
            <Bar
              dataKey="cancel"
              stackId="a"
              fill="#BFBFBF"
              radius={[9, 9, 9, 9]} // All corners rounded 9px
            />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  )
}