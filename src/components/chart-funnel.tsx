"use client"

import { useState, useEffect } from "react"
import { Search, X, Calendar } from "lucide-react"
import { format } from "date-fns"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Generate daily funnel data for the last 30 days
const generateFunnelData = () => {
  const data = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      openedApp: 100, // Always 100% baseline
      startedFtue: 80 + Math.random() * 15, // 80-95%
      completedLevel1: 60 + Math.random() * 20, // 60-80%
      completedLevel5: 15 + Math.random() * 25, // 15-40%
      // Lifetime funnel metrics
      completedLevel10: 8 + Math.random() * 15, // 8-23%
      completedLevel20: 3 + Math.random() * 10, // 3-13%
      madePurchase: 2 + Math.random() * 8, // 2-10%
      subscribed: 1 + Math.random() * 5, // 1-6%
    })
  }
  
  return data
}

const chartData = generateFunnelData()

// Country-specific funnel data
const countryFunnelData = chartData.map(item => ({
  ...item,
  us: item.startedFtue * 1.1, // US performs better
  br: item.startedFtue * 0.9, // Brazil slightly lower
  in: item.startedFtue * 0.95, // India slightly lower
  ge: item.startedFtue * 1.05, // Germany slightly better
  ca: item.startedFtue * 1.08, // Canada better
  others: item.startedFtue * 0.85, // Others lower
}))

// Acquisition campaign funnel data
const campaignFunnelData = chartData.map(item => ({
  ...item,
  organic: item.startedFtue * 1.15, // Organic performs best
  paid: item.startedFtue * 0.95, // Paid slightly lower
  social: item.startedFtue * 0.9, // Social lower
  referral: item.startedFtue * 1.1, // Referral good
  email: item.startedFtue * 0.85, // Email lower
  others: item.startedFtue * 0.8, // Others lowest
}))

const chartConfig = {
  openedApp: { label: "Opened App", color: "hsl(var(--chart-1))" },
  startedFtue: { label: "Started FTUE", color: "hsl(var(--chart-2))" },
  completedLevel1: { label: "Completed Level 1", color: "hsl(var(--chart-3))" },
  completedLevel5: { label: "Completed Level 5", color: "hsl(var(--chart-4))" },
  // Lifetime funnel metrics
  completedLevel10: { label: "Completed Level 10", color: "hsl(60, 70%, 50%)" },
  completedLevel20: { label: "Completed Level 20", color: "hsl(120, 70%, 50%)" },
  madePurchase: { label: "Made Purchase", color: "hsl(180, 70%, 50%)" },
  subscribed: { label: "Subscribed", color: "hsl(240, 70%, 50%)" },
  // Country colors
  us: { label: "US", color: "hsl(220, 70%, 50%)" },
  br: { label: "Brazil", color: "hsl(160, 70%, 50%)" },
  in: { label: "India", color: "hsl(40, 70%, 50%)" },
  ge: { label: "Germany", color: "hsl(280, 70%, 50%)" },
  ca: { label: "Canada", color: "hsl(120, 70%, 50%)" },
  others: { label: "Others", color: "hsl(300, 70%, 50%)" },
  // Campaign colors
  organic: { label: "Organic", color: "hsl(60, 70%, 50%)" },
  paid: { label: "Paid", color: "hsl(200, 70%, 50%)" },
  social: { label: "Social", color: "hsl(320, 70%, 50%)" },
  referral: { label: "Referral", color: "hsl(80, 70%, 50%)" },
  email: { label: "Email", color: "hsl(240, 70%, 50%)" },
}

export function ChartFunnel() {
  const [viewType, setViewType] = useState("default")
  const [funnelType, setFunnelType] = useState("day0") // day0 or lifetime
  const [dateRange, setDateRange] = useState("30d")
  const [isExpanded, setIsExpanded] = useState(false)

  // Set default date range for mobile
  useEffect(() => {
    const isMobile = window.innerWidth < 768
    if (isMobile) {
      setDateRange("7d")
    }
  }, [])

  // Filter data based on date range
  const filteredData = chartData.slice(-parseInt(dateRange.replace('d', '')))

  const getChartData = () => {
    if (viewType === "country") {
      return countryFunnelData.slice(-parseInt(dateRange.replace('d', '')))
    } else if (viewType === "campaign") {
      return campaignFunnelData.slice(-parseInt(dateRange.replace('d', '')))
    }
    return filteredData
  }

  const getBarComponents = () => {
    const data = getChartData()
    
    if (viewType === "country") {
      return (
        <>
          <Bar dataKey="us" fill="hsl(220, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="br" fill="hsl(160, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="in" fill="hsl(40, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="ge" fill="hsl(280, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="ca" fill="hsl(120, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="others" fill="hsl(300, 70%, 50%)" radius={[4, 4, 0, 0]} />
        </>
      )
    } else if (viewType === "campaign") {
      return (
        <>
          <Bar dataKey="organic" fill="hsl(60, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="paid" fill="hsl(200, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="social" fill="hsl(320, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="referral" fill="hsl(80, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="email" fill="hsl(240, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="others" fill="hsl(300, 70%, 50%)" radius={[4, 4, 0, 0]} />
        </>
      )
    } else if (funnelType === "lifetime") {
      return (
        <>
          <Bar dataKey="openedApp" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="startedFtue" fill="hsl(var(--chart-2))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel1" fill="hsl(var(--chart-3))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel5" fill="hsl(var(--chart-4))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel10" fill="hsl(60, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel20" fill="hsl(120, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="madePurchase" fill="hsl(180, 70%, 50%)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="subscribed" fill="hsl(240, 70%, 50%)" radius={[4, 4, 0, 0]} />
        </>
      )
    } else {
      // Day 0 funnel
      return (
        <>
          <Bar dataKey="openedApp" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="startedFtue" fill="hsl(var(--chart-2))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel1" fill="hsl(var(--chart-3))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="completedLevel5" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
        </>
      )
    }
  }

  return (
    <Card className="relative">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Cohort Funnel</CardTitle>
            <CardDescription>
              Day-on-day conversion funnel analysis
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {/* View filters */}
            <div className="hidden sm:block">
              <ToggleGroup
                type="single"
                value={viewType}
                onValueChange={(value) => setViewType(value || "default")}
                className="grid w-full grid-cols-3"
              >
                <ToggleGroupItem value="default">Default</ToggleGroupItem>
                <ToggleGroupItem value="country">By Country</ToggleGroupItem>
                <ToggleGroupItem value="campaign">By Campaign</ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div className="sm:hidden">
              <Select value={viewType} onValueChange={setViewType}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="country">By Country</SelectItem>
                  <SelectItem value="campaign">By Campaign</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Date range dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                  <Calendar className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDateRange("7d")}>
                  Last 7 days
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateRange("30d")}>
                  Last 30 days
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateRange("45d")}>
                  Last 45 days
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        {/* Funnel type toggle */}
        <div className="flex items-center gap-2 mt-2">
          <ToggleGroup
            type="single"
            value={funnelType}
            onValueChange={(value) => setFunnelType(value || "day0")}
            className="grid w-full grid-cols-2"
          >
            <ToggleGroupItem value="day0">Day 0 Funnel</ToggleGroupItem>
            <ToggleGroupItem value="lifetime">Lifetime Funnel</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <ChartContainer
            config={chartConfig}
            className="h-[200px] w-full"
          >
            <BarChart
              data={getChartData()}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => format(new Date(value), "MMM dd")}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `${value}%`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              {getBarComponents()}
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
      <CardFooter className="flex items-center gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-medium leading-none">
          {viewType === "country" 
            ? "Conversion funnel segmented by country" 
            : viewType === "campaign" 
            ? "Conversion funnel segmented by acquisition campaign"
            : funnelType === "lifetime"
            ? "Lifetime conversion funnel analysis"
            : "Day 0 conversion funnel analysis"
          }
        </div>
      </CardFooter>
      
      {/* Floating magnifying glass button */}
      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute bottom-4 right-4 h-8 w-8 rounded-full p-0"
        size="sm"
      >
        {isExpanded ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
      </Button>

      {/* Expandable insights section */}
      {isExpanded && (
        <div className="border-t bg-muted/50 p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Key Insights</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Strong FTUE start rate at 86%</li>
                <li>• Major drop-off at Level 1 completion</li>
                <li>• Level 5 completion rate needs improvement</li>
                <li>• Early engagement critical for progression</li>
              </ul>
            </div>
            <Separator orientation="vertical" className="hidden lg:block h-auto" />
            <Separator orientation="horizontal" className="lg:hidden" />
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Top Recommendations</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Optimize Level 1 difficulty curve</li>
                <li>• Add progression rewards system</li>
                <li>• Implement tutorial improvements</li>
                <li>• Focus on Level 5 completion incentives</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
