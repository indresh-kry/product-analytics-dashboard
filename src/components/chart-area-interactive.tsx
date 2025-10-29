"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { Calendar, Search, X } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-04-01", newUsers: 222, repeatUsers: 150 },
  { date: "2024-04-02", newUsers: 97, repeatUsers: 180 },
  { date: "2024-04-03", newUsers: 167, repeatUsers: 120 },
  { date: "2024-04-04", newUsers: 242, repeatUsers: 260 },
  { date: "2024-04-05", newUsers: 373, repeatUsers: 290 },
  { date: "2024-04-06", newUsers: 301, repeatUsers: 340 },
  { date: "2024-04-07", newUsers: 245, repeatUsers: 180 },
  { date: "2024-04-08", newUsers: 409, repeatUsers: 320 },
  { date: "2024-04-09", newUsers: 59, repeatUsers: 110 },
  { date: "2024-04-10", newUsers: 261, repeatUsers: 190 },
  { date: "2024-04-11", newUsers: 327, repeatUsers: 350 },
  { date: "2024-04-12", newUsers: 292, repeatUsers: 210 },
  { date: "2024-04-13", newUsers: 342, repeatUsers: 380 },
  { date: "2024-04-14", newUsers: 137, repeatUsers: 220 },
  { date: "2024-04-15", newUsers: 120, repeatUsers: 170 },
  { date: "2024-04-16", newUsers: 138, repeatUsers: 190 },
  { date: "2024-04-17", newUsers: 446, repeatUsers: 360 },
  { date: "2024-04-18", newUsers: 364, repeatUsers: 410 },
  { date: "2024-04-19", newUsers: 243, repeatUsers: 180 },
  { date: "2024-04-20", newUsers: 89, repeatUsers: 150 },
  { date: "2024-04-21", newUsers: 137, repeatUsers: 200 },
  { date: "2024-04-22", newUsers: 224, repeatUsers: 170 },
  { date: "2024-04-23", newUsers: 138, repeatUsers: 230 },
  { date: "2024-04-24", newUsers: 387, repeatUsers: 290 },
  { date: "2024-04-25", newUsers: 215, repeatUsers: 250 },
  { date: "2024-04-26", newUsers: 75, repeatUsers: 130 },
  { date: "2024-04-27", newUsers: 383, repeatUsers: 420 },
  { date: "2024-04-28", newUsers: 122, repeatUsers: 180 },
  { date: "2024-04-29", newUsers: 315, repeatUsers: 240 },
  { date: "2024-04-30", newUsers: 454, repeatUsers: 380 },
  { date: "2024-05-01", newUsers: 165, repeatUsers: 220 },
  { date: "2024-05-02", newUsers: 293, repeatUsers: 310 },
  { date: "2024-05-03", newUsers: 247, repeatUsers: 190 },
  { date: "2024-05-04", newUsers: 385, repeatUsers: 420 },
  { date: "2024-05-05", newUsers: 481, repeatUsers: 390 },
  { date: "2024-05-06", newUsers: 498, repeatUsers: 520 },
  { date: "2024-05-07", newUsers: 388, repeatUsers: 300 },
  { date: "2024-05-08", newUsers: 149, repeatUsers: 210 },
  { date: "2024-05-09", newUsers: 227, repeatUsers: 180 },
  { date: "2024-05-10", newUsers: 293, repeatUsers: 330 },
  { date: "2024-05-11", newUsers: 335, repeatUsers: 270 },
  { date: "2024-05-12", newUsers: 197, repeatUsers: 240 },
  { date: "2024-05-13", newUsers: 197, repeatUsers: 160 },
  { date: "2024-05-14", newUsers: 448, repeatUsers: 490 },
  { date: "2024-05-15", newUsers: 473, repeatUsers: 380 },
  { date: "2024-05-16", newUsers: 338, repeatUsers: 400 },
  { date: "2024-05-17", newUsers: 499, repeatUsers: 420 },
  { date: "2024-05-18", newUsers: 315, repeatUsers: 350 },
  { date: "2024-05-19", newUsers: 235, repeatUsers: 180 },
  { date: "2024-05-20", newUsers: 177, repeatUsers: 230 },
  { date: "2024-05-21", newUsers: 82, repeatUsers: 140 },
  { date: "2024-05-22", newUsers: 81, repeatUsers: 120 },
  { date: "2024-05-23", newUsers: 252, repeatUsers: 290 },
  { date: "2024-05-24", newUsers: 294, repeatUsers: 220 },
  { date: "2024-05-25", newUsers: 201, repeatUsers: 250 },
  { date: "2024-05-26", newUsers: 213, repeatUsers: 170 },
  { date: "2024-05-27", newUsers: 420, repeatUsers: 460 },
  { date: "2024-05-28", newUsers: 233, repeatUsers: 190 },
  { date: "2024-05-29", newUsers: 78, repeatUsers: 130 },
  { date: "2024-05-30", newUsers: 340, repeatUsers: 280 },
  { date: "2024-05-31", newUsers: 178, repeatUsers: 230 },
  { date: "2024-06-01", newUsers: 178, repeatUsers: 200 },
  { date: "2024-06-02", newUsers: 470, repeatUsers: 410 },
  { date: "2024-06-03", newUsers: 103, repeatUsers: 160 },
  { date: "2024-06-04", newUsers: 439, repeatUsers: 380 },
  { date: "2024-06-05", newUsers: 88, repeatUsers: 140 },
  { date: "2024-06-06", newUsers: 294, repeatUsers: 250 },
  { date: "2024-06-07", newUsers: 323, repeatUsers: 370 },
  { date: "2024-06-08", newUsers: 385, repeatUsers: 320 },
  { date: "2024-06-09", newUsers: 438, repeatUsers: 480 },
  { date: "2024-06-10", newUsers: 155, repeatUsers: 200 },
  { date: "2024-06-11", newUsers: 92, repeatUsers: 150 },
  { date: "2024-06-12", newUsers: 492, repeatUsers: 420 },
  { date: "2024-06-13", newUsers: 81, repeatUsers: 130 },
  { date: "2024-06-14", newUsers: 426, repeatUsers: 380 },
  { date: "2024-06-15", newUsers: 307, repeatUsers: 350 },
  { date: "2024-06-16", newUsers: 371, repeatUsers: 310 },
  { date: "2024-06-17", newUsers: 475, repeatUsers: 520 },
  { date: "2024-06-18", newUsers: 107, repeatUsers: 170 },
  { date: "2024-06-19", newUsers: 341, repeatUsers: 290 },
  { date: "2024-06-20", newUsers: 408, repeatUsers: 450 },
  { date: "2024-06-21", newUsers: 169, repeatUsers: 210 },
  { date: "2024-06-22", newUsers: 317, repeatUsers: 270 },
  { date: "2024-06-23", newUsers: 480, repeatUsers: 530 },
  { date: "2024-06-24", newUsers: 132, repeatUsers: 180 },
  { date: "2024-06-25", newUsers: 141, repeatUsers: 190 },
  { date: "2024-06-26", newUsers: 434, repeatUsers: 380 },
  { date: "2024-06-27", newUsers: 448, repeatUsers: 490 },
  { date: "2024-06-28", newUsers: 149, repeatUsers: 200 },
  { date: "2024-06-29", newUsers: 103, repeatUsers: 160 },
  { date: "2024-06-30", newUsers: 446, repeatUsers: 400 },
]

const chartConfig = {
  newUsers: {
    label: "New Users",
    color: "hsl(var(--primary))",
  },
  repeatUsers: {
    label: "Repeat Users", 
    color: "hsl(var(--primary))",
  },
  // Player Age segments
  d0: { label: "D0", color: "hsl(220, 70%, 50%)" },
  d1: { label: "D1", color: "hsl(160, 70%, 50%)" },
  d2d7: { label: "D2-D7", color: "hsl(40, 70%, 50%)" },
  d8d15: { label: "D8-D15", color: "hsl(280, 70%, 50%)" },
  d16d30: { label: "D16-D30", color: "hsl(320, 70%, 50%)" },
  d31plus: { label: "D31+", color: "hsl(0, 70%, 50%)" },
  // Country segments
  us: { label: "US", color: "hsl(220, 70%, 50%)" },
  br: { label: "BR", color: "hsl(160, 70%, 50%)" },
  in: { label: "IN", color: "hsl(40, 70%, 50%)" },
  ge: { label: "GE", color: "hsl(280, 70%, 50%)" },
  ca: { label: "CA", color: "hsl(320, 70%, 50%)" },
  others: { label: "Others", color: "hsl(0, 70%, 50%)" },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [viewType, setViewType] = React.useState("playerAge")
  const [dateRange, setDateRange] = React.useState("30d")
  const [isExpanded, setIsExpanded] = React.useState(false)

  React.useEffect(() => {
    if (isMobile) {
      setDateRange("7d")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 30
    if (dateRange === "7d") {
      daysToSubtract = 7
    } else if (dateRange === "45d") {
      daysToSubtract = 45
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  const getChartData = () => {
    if (viewType === "playerAge") {
      return filteredData.map(item => ({
        ...item,
        d0: Math.floor(item.newUsers * 0.3),
        d1: Math.floor(item.newUsers * 0.2),
        d2d7: Math.floor(item.newUsers * 0.25),
        d8d15: Math.floor(item.newUsers * 0.15),
        d16d30: Math.floor(item.newUsers * 0.08),
        d31plus: Math.floor(item.newUsers * 0.02),
      }))
    } else if (viewType === "country") {
      return filteredData.map(item => ({
        ...item,
        us: Math.floor(item.newUsers * 0.4),
        br: Math.floor(item.newUsers * 0.2),
        in: Math.floor(item.newUsers * 0.15),
        ge: Math.floor(item.newUsers * 0.1),
        ca: Math.floor(item.newUsers * 0.1),
        others: Math.floor(item.newUsers * 0.05),
      }))
    }
    return filteredData
  }

  const getAreaComponents = () => {
    if (viewType === "playerAge") {
      return [
        <Area key="d0" dataKey="d0" type="natural" fill="url(#fillD0)" stroke="hsl(220, 70%, 50%)" stackId="a" />,
        <Area key="d1" dataKey="d1" type="natural" fill="url(#fillD1)" stroke="hsl(160, 70%, 50%)" stackId="a" />,
        <Area key="d2d7" dataKey="d2d7" type="natural" fill="url(#fillD2D7)" stroke="hsl(40, 70%, 50%)" stackId="a" />,
        <Area key="d8d15" dataKey="d8d15" type="natural" fill="url(#fillD8D15)" stroke="hsl(280, 70%, 50%)" stackId="a" />,
        <Area key="d16d30" dataKey="d16d30" type="natural" fill="url(#fillD16D30)" stroke="hsl(320, 70%, 50%)" stackId="a" />,
        <Area key="d31plus" dataKey="d31plus" type="natural" fill="url(#fillD31Plus)" stroke="hsl(0, 70%, 50%)" stackId="a" />,
      ]
    } else if (viewType === "country") {
      return [
        <Area key="us" dataKey="us" type="natural" fill="url(#fillUS)" stroke="hsl(220, 70%, 50%)" stackId="a" />,
        <Area key="br" dataKey="br" type="natural" fill="url(#fillBR)" stroke="hsl(160, 70%, 50%)" stackId="a" />,
        <Area key="in" dataKey="in" type="natural" fill="url(#fillIN)" stroke="hsl(40, 70%, 50%)" stackId="a" />,
        <Area key="ge" dataKey="ge" type="natural" fill="url(#fillGE)" stroke="hsl(280, 70%, 50%)" stackId="a" />,
        <Area key="ca" dataKey="ca" type="natural" fill="url(#fillCA)" stroke="hsl(320, 70%, 50%)" stackId="a" />,
        <Area key="others" dataKey="others" type="natural" fill="url(#fillOthers)" stroke="hsl(0, 70%, 50%)" stackId="a" />,
      ]
    }
    return []
  }

  return (
    <Card className="@container/card relative">
      <CardHeader>
        <CardTitle>Daily Active Users</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            By Player Age
          </span>
          <span className="@[540px]/card:hidden">By Player Age</span>
        </CardDescription>
        <CardAction>
          <div className="flex items-center gap-2">
            <ToggleGroup
              type="single"
              value={viewType}
              onValueChange={setViewType}
              variant="outline"
              className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
            >
              <ToggleGroupItem value="playerAge">By Player Age</ToggleGroupItem>
              <ToggleGroupItem value="country">By Country</ToggleGroupItem>
            </ToggleGroup>
            <Select value={viewType} onValueChange={setViewType}>
              <SelectTrigger
                className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
                size="sm"
                aria-label="Select view type"
              >
                <SelectValue placeholder="By Player Age" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="playerAge" className="rounded-lg">
                  By Player Age
                </SelectItem>
                <SelectItem value="country" className="rounded-lg">
                  By Country
                </SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {dateRange === "7d" ? "Last 7 days" : 
                     dateRange === "30d" ? "Last 30 days" : 
                     dateRange === "45d" ? "Last 45 days" : "Last 30 days"}
                  </span>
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
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={getChartData()}>
            <defs>
              <linearGradient id="fillNewUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillRepeatUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              </linearGradient>
              {/* Player Age gradients */}
              <linearGradient id="fillD0" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(220, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(220, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillD1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(160, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillD2D7" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(40, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(40, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillD8D15" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(280, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(280, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillD16D30" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(320, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(320, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillD31Plus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(0, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              {/* Country gradients */}
              <linearGradient id="fillUS" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(220, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(220, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillBR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(160, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillIN" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(40, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(40, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillGE" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(280, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(280, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillCA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(320, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(320, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillOthers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 70%, 50%)" stopOpacity={1.0} />
                <stop offset="95%" stopColor="hsl(0, 70%, 50%)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            {getAreaComponents()}
          </AreaChart>
        </ChartContainer>
        
        {/* Floating Magnifying Glass Button */}
        <Button
          variant="outline"
          size="sm"
          className="absolute bottom-4 right-4 h-10 w-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
        </Button>
      </CardContent>
      
      {/* Expandable Insights Section */}
      {isExpanded && (
        <div className="border-t bg-muted/30 p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Key Insights Section */}
            <div className="flex-1 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Key Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">D0-D1 users</span> show strong initial engagement with 50% of new user activity concentrated in the first two days.
                  </p>
                </div>
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">D2-D7 segment</span> represents the critical retention window where 25% of users remain active.
                  </p>
                </div>
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Long-term retention</span> (D31+) shows only 2% of users, indicating significant drop-off after the first month.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Divider */}
            <Separator orientation="vertical" className="hidden lg:block h-auto" />
            <Separator orientation="horizontal" className="lg:hidden" />
            
            {/* Top Recommendations Section */}
            <div className="flex-1 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Top Recommendations</h3>
              <div className="space-y-3">
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Focus on D2-D7 retention:</span> Implement targeted onboarding campaigns to improve mid-term user engagement.
                  </p>
                </div>
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Enhance D0-D1 experience:</span> Optimize first-time user experience to maximize initial engagement.
                  </p>
                </div>
                <div className="p-3 bg-background rounded-lg border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Address long-term churn:</span> Develop re-engagement strategies for users approaching the 30-day mark.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
