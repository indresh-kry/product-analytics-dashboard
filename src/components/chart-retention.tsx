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

// Generate daily retention data for the last 30 days
const generateRetentionData = () => {
  const data = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      d1: 80 + Math.random() * 10, // D1 retention: 80-90%
      d7: 60 + Math.random() * 15, // D7 retention: 60-75%
      d15: 40 + Math.random() * 20, // D15 retention: 40-60%
      d30: 25 + Math.random() * 15, // D30 retention: 25-40%
    })
  }
  
  return data
}

const chartData = generateRetentionData()

// Country-specific retention data
const countryRetentionData = chartData.map(item => ({
  ...item,
  us: item.d1 * 1.1, // US performs better
  br: item.d1 * 0.9, // Brazil slightly lower
  in: item.d1 * 0.95, // India slightly lower
  ge: item.d1 * 1.05, // Germany slightly better
  ca: item.d1 * 1.08, // Canada better
  others: item.d1 * 0.85, // Others lower
}))

// Acquisition campaign retention data
const campaignRetentionData = chartData.map(item => ({
  ...item,
  organic: item.d1 * 1.15, // Organic performs best
  paid: item.d1 * 0.95, // Paid slightly lower
  social: item.d1 * 0.9, // Social lower
  referral: item.d1 * 1.1, // Referral good
  email: item.d1 * 0.85, // Email lower
  others: item.d1 * 0.8, // Others lowest
}))

const chartConfig = {
  d1: { label: "D1 Retention", color: "hsl(var(--chart-1))" },
  d7: { label: "D7 Retention", color: "hsl(var(--chart-2))" },
  d15: { label: "D15 Retention", color: "hsl(var(--chart-3))" },
  d30: { label: "D30 Retention", color: "hsl(var(--chart-4))" },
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

export function ChartRetention() {
  const [viewType, setViewType] = useState("default")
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
      return countryRetentionData.slice(-parseInt(dateRange.replace('d', '')))
    } else if (viewType === "campaign") {
      return campaignRetentionData.slice(-parseInt(dateRange.replace('d', '')))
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
    } else {
      return (
        <>
          <Bar dataKey="d1" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="d7" fill="hsl(var(--chart-2))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="d15" fill="hsl(var(--chart-3))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="d30" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
        </>
      )
    }
  }

  return (
    <Card className="relative">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Cohort Retention</CardTitle>
            <CardDescription>
              User retention rates by day cohort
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
            ? "Retention rates segmented by country" 
            : viewType === "campaign" 
            ? "Retention rates segmented by acquisition campaign"
            : "User retention rates by day cohort"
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
                <li>• D1 retention strong at 85.2%</li>
                <li>• Significant drop-off between D7 and D15</li>
                <li>• D30 retention below industry average</li>
                <li>• Early engagement critical for long-term retention</li>
              </ul>
            </div>
            <Separator orientation="vertical" className="hidden lg:block h-auto" />
            <Separator orientation="horizontal" className="lg:hidden" />
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Top Recommendations</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Improve onboarding flow for D7-D15 gap</li>
                <li>• Implement re-engagement campaigns</li>
                <li>• Focus on core loop optimization</li>
                <li>• Add retention-focused features</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
