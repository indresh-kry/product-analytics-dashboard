"use client"

import { useState, useEffect } from "react"
import { Calendar, Search, X } from "lucide-react"
import { format } from "date-fns"
import {
  Area,
  AreaChart,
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
  CardAction,
} from "@/components/ui/card"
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// Time series data for Total Revenue (line chart)
const chartData = [
  { date: "2024-01-01", totalRevenue: 1200, iap: 450, ads: 350, subs: 400 },
  { date: "2024-01-02", totalRevenue: 1350, iap: 520, ads: 380, subs: 450 },
  { date: "2024-01-03", totalRevenue: 1100, iap: 380, ads: 320, subs: 400 },
  { date: "2024-01-04", totalRevenue: 1450, iap: 580, ads: 420, subs: 450 },
  { date: "2024-01-05", totalRevenue: 1600, iap: 650, ads: 450, subs: 500 },
  { date: "2024-01-06", totalRevenue: 1800, iap: 720, ads: 480, subs: 600 },
  { date: "2024-01-07", totalRevenue: 1700, iap: 680, ads: 420, subs: 600 },
  { date: "2024-01-08", totalRevenue: 1900, iap: 750, ads: 550, subs: 600 },
  { date: "2024-01-09", totalRevenue: 2100, iap: 820, ads: 580, subs: 700 },
  { date: "2024-01-10", totalRevenue: 1950, iap: 780, ads: 470, subs: 700 },
  { date: "2024-01-11", totalRevenue: 2200, iap: 850, ads: 550, subs: 800 },
  { date: "2024-01-12", totalRevenue: 2400, iap: 920, ads: 580, subs: 900 },
  { date: "2024-01-13", totalRevenue: 2300, iap: 880, ads: 520, subs: 900 },
  { date: "2024-01-14", totalRevenue: 2500, iap: 950, ads: 550, subs: 1000 },
  { date: "2024-01-15", totalRevenue: 2700, iap: 1020, ads: 580, subs: 1100 },
  { date: "2024-01-16", totalRevenue: 2600, iap: 980, ads: 520, subs: 1100 },
  { date: "2024-01-17", totalRevenue: 2800, iap: 1050, ads: 550, subs: 1200 },
  { date: "2024-01-18", totalRevenue: 3000, iap: 1120, ads: 580, subs: 1300 },
  { date: "2024-01-19", totalRevenue: 2900, iap: 1080, ads: 520, subs: 1300 },
  { date: "2024-01-20", totalRevenue: 3100, iap: 1150, ads: 550, subs: 1400 },
  { date: "2024-01-21", totalRevenue: 3200, iap: 1180, ads: 620, subs: 1400 },
  { date: "2024-01-22", totalRevenue: 3300, iap: 1220, ads: 580, subs: 1500 },
  { date: "2024-01-23", totalRevenue: 3400, iap: 1250, ads: 550, subs: 1600 },
  { date: "2024-01-24", totalRevenue: 3500, iap: 1280, ads: 620, subs: 1600 },
  { date: "2024-01-25", totalRevenue: 3600, iap: 1320, ads: 580, subs: 1700 },
  { date: "2024-01-26", totalRevenue: 3700, iap: 1350, ads: 550, subs: 1800 },
  { date: "2024-01-27", totalRevenue: 3800, iap: 1380, ads: 620, subs: 1800 },
  { date: "2024-01-28", totalRevenue: 3900, iap: 1420, ads: 580, subs: 1900 },
  { date: "2024-01-29", totalRevenue: 4000, iap: 1450, ads: 550, subs: 2000 },
  { date: "2024-01-30", totalRevenue: 4100, iap: 1480, ads: 620, subs: 2000 },
]

// ARPU data by player age segments
const arpuPlayerAgeData = [
  { date: "2024-01-01", d0: 0.15, d1: 0.12, d2d7: 0.18, d8d15: 0.25, d16d30: 0.32, d31plus: 0.45 },
  { date: "2024-01-02", d0: 0.16, d1: 0.13, d2d7: 0.19, d8d15: 0.26, d16d30: 0.33, d31plus: 0.46 },
  { date: "2024-01-03", d0: 0.14, d1: 0.11, d2d7: 0.17, d8d15: 0.24, d16d30: 0.31, d31plus: 0.44 },
  { date: "2024-01-04", d0: 0.17, d1: 0.14, d2d7: 0.20, d8d15: 0.27, d16d30: 0.34, d31plus: 0.47 },
  { date: "2024-01-05", d0: 0.18, d1: 0.15, d2d7: 0.21, d8d15: 0.28, d16d30: 0.35, d31plus: 0.48 },
  { date: "2024-01-06", d0: 0.19, d1: 0.16, d2d7: 0.22, d8d15: 0.29, d16d30: 0.36, d31plus: 0.49 },
  { date: "2024-01-07", d0: 0.17, d1: 0.14, d2d7: 0.20, d8d15: 0.27, d16d30: 0.34, d31plus: 0.47 },
  { date: "2024-01-08", d0: 0.20, d1: 0.17, d2d7: 0.23, d8d15: 0.30, d16d30: 0.37, d31plus: 0.50 },
  { date: "2024-01-09", d0: 0.21, d1: 0.18, d2d7: 0.24, d8d15: 0.31, d16d30: 0.38, d31plus: 0.51 },
  { date: "2024-01-10", d0: 0.19, d1: 0.16, d2d7: 0.22, d8d15: 0.29, d16d30: 0.36, d31plus: 0.49 },
  { date: "2024-01-11", d0: 0.22, d1: 0.19, d2d7: 0.25, d8d15: 0.32, d16d30: 0.39, d31plus: 0.52 },
  { date: "2024-01-12", d0: 0.23, d1: 0.20, d2d7: 0.26, d8d15: 0.33, d16d30: 0.40, d31plus: 0.53 },
  { date: "2024-01-13", d0: 0.21, d1: 0.18, d2d7: 0.24, d8d15: 0.31, d16d30: 0.38, d31plus: 0.51 },
  { date: "2024-01-14", d0: 0.24, d1: 0.21, d2d7: 0.27, d8d15: 0.34, d16d30: 0.41, d31plus: 0.54 },
  { date: "2024-01-15", d0: 0.25, d1: 0.22, d2d7: 0.28, d8d15: 0.35, d16d30: 0.42, d31plus: 0.55 },
  { date: "2024-01-16", d0: 0.23, d1: 0.20, d2d7: 0.26, d8d15: 0.33, d16d30: 0.40, d31plus: 0.53 },
  { date: "2024-01-17", d0: 0.26, d1: 0.23, d2d7: 0.29, d8d15: 0.36, d16d30: 0.43, d31plus: 0.56 },
  { date: "2024-01-18", d0: 0.27, d1: 0.24, d2d7: 0.30, d8d15: 0.37, d16d30: 0.44, d31plus: 0.57 },
  { date: "2024-01-19", d0: 0.25, d1: 0.22, d2d7: 0.28, d8d15: 0.35, d16d30: 0.42, d31plus: 0.55 },
  { date: "2024-01-20", d0: 0.28, d1: 0.25, d2d7: 0.31, d8d15: 0.38, d16d30: 0.45, d31plus: 0.58 },
  { date: "2024-01-21", d0: 0.29, d1: 0.26, d2d7: 0.32, d8d15: 0.39, d16d30: 0.46, d31plus: 0.59 },
  { date: "2024-01-22", d0: 0.30, d1: 0.27, d2d7: 0.33, d8d15: 0.40, d16d30: 0.47, d31plus: 0.60 },
  { date: "2024-01-23", d0: 0.31, d1: 0.28, d2d7: 0.34, d8d15: 0.41, d16d30: 0.48, d31plus: 0.61 },
  { date: "2024-01-24", d0: 0.32, d1: 0.29, d2d7: 0.35, d8d15: 0.42, d16d30: 0.49, d31plus: 0.62 },
  { date: "2024-01-25", d0: 0.33, d1: 0.30, d2d7: 0.36, d8d15: 0.43, d16d30: 0.50, d31plus: 0.63 },
  { date: "2024-01-26", d0: 0.34, d1: 0.31, d2d7: 0.37, d8d15: 0.44, d16d30: 0.51, d31plus: 0.64 },
  { date: "2024-01-27", d0: 0.35, d1: 0.32, d2d7: 0.38, d8d15: 0.45, d16d30: 0.52, d31plus: 0.65 },
  { date: "2024-01-28", d0: 0.36, d1: 0.33, d2d7: 0.39, d8d15: 0.46, d16d30: 0.53, d31plus: 0.66 },
  { date: "2024-01-29", d0: 0.37, d1: 0.34, d2d7: 0.40, d8d15: 0.47, d16d30: 0.54, d31plus: 0.67 },
  { date: "2024-01-30", d0: 0.38, d1: 0.35, d2d7: 0.41, d8d15: 0.48, d16d30: 0.55, d31plus: 0.68 },
]

// ARPU data by country segments
const arpuCountryData = [
  { date: "2024-01-01", us: 0.28, br: 0.22, in: 0.18, ge: 0.25, ca: 0.30, others: 0.15 },
  { date: "2024-01-02", us: 0.29, br: 0.23, in: 0.19, ge: 0.26, ca: 0.31, others: 0.16 },
  { date: "2024-01-03", us: 0.27, br: 0.21, in: 0.17, ge: 0.24, ca: 0.29, others: 0.14 },
  { date: "2024-01-04", us: 0.30, br: 0.24, in: 0.20, ge: 0.27, ca: 0.32, others: 0.17 },
  { date: "2024-01-05", us: 0.31, br: 0.25, in: 0.21, ge: 0.28, ca: 0.33, others: 0.18 },
  { date: "2024-01-06", us: 0.32, br: 0.26, in: 0.22, ge: 0.29, ca: 0.34, others: 0.19 },
  { date: "2024-01-07", us: 0.30, br: 0.24, in: 0.20, ge: 0.27, ca: 0.32, others: 0.17 },
  { date: "2024-01-08", us: 0.33, br: 0.27, in: 0.23, ge: 0.30, ca: 0.35, others: 0.20 },
  { date: "2024-01-09", us: 0.34, br: 0.28, in: 0.24, ge: 0.31, ca: 0.36, others: 0.21 },
  { date: "2024-01-10", us: 0.32, br: 0.26, in: 0.22, ge: 0.29, ca: 0.34, others: 0.19 },
  { date: "2024-01-11", us: 0.35, br: 0.29, in: 0.25, ge: 0.32, ca: 0.37, others: 0.22 },
  { date: "2024-01-12", us: 0.36, br: 0.30, in: 0.26, ge: 0.33, ca: 0.38, others: 0.23 },
  { date: "2024-01-13", us: 0.34, br: 0.28, in: 0.24, ge: 0.31, ca: 0.36, others: 0.21 },
  { date: "2024-01-14", us: 0.37, br: 0.31, in: 0.27, ge: 0.34, ca: 0.39, others: 0.24 },
  { date: "2024-01-15", us: 0.38, br: 0.32, in: 0.28, ge: 0.35, ca: 0.40, others: 0.25 },
  { date: "2024-01-16", us: 0.36, br: 0.30, in: 0.26, ge: 0.33, ca: 0.38, others: 0.23 },
  { date: "2024-01-17", us: 0.39, br: 0.33, in: 0.29, ge: 0.36, ca: 0.41, others: 0.26 },
  { date: "2024-01-18", us: 0.40, br: 0.34, in: 0.30, ge: 0.37, ca: 0.42, others: 0.27 },
  { date: "2024-01-19", us: 0.38, br: 0.32, in: 0.28, ge: 0.35, ca: 0.40, others: 0.25 },
  { date: "2024-01-20", us: 0.41, br: 0.35, in: 0.31, ge: 0.38, ca: 0.43, others: 0.28 },
  { date: "2024-01-21", us: 0.42, br: 0.36, in: 0.32, ge: 0.39, ca: 0.44, others: 0.29 },
  { date: "2024-01-22", us: 0.43, br: 0.37, in: 0.33, ge: 0.40, ca: 0.45, others: 0.30 },
  { date: "2024-01-23", us: 0.44, br: 0.38, in: 0.34, ge: 0.41, ca: 0.46, others: 0.31 },
  { date: "2024-01-24", us: 0.45, br: 0.39, in: 0.35, ge: 0.42, ca: 0.47, others: 0.32 },
  { date: "2024-01-25", us: 0.46, br: 0.40, in: 0.36, ge: 0.43, ca: 0.48, others: 0.33 },
  { date: "2024-01-26", us: 0.47, br: 0.41, in: 0.37, ge: 0.44, ca: 0.49, others: 0.34 },
  { date: "2024-01-27", us: 0.48, br: 0.42, in: 0.38, ge: 0.45, ca: 0.50, others: 0.35 },
  { date: "2024-01-28", us: 0.49, br: 0.43, in: 0.39, ge: 0.46, ca: 0.51, others: 0.36 },
  { date: "2024-01-29", us: 0.50, br: 0.44, in: 0.40, ge: 0.47, ca: 0.52, others: 0.37 },
  { date: "2024-01-30", us: 0.51, br: 0.45, in: 0.41, ge: 0.48, ca: 0.53, others: 0.38 },
]

// ARPU data by revenue type segments
const arpuRevenueTypeData = [
  { date: "2024-01-01", iap: 0.20, ads: 0.13, subs: 0.35 },
  { date: "2024-01-02", iap: 0.21, ads: 0.14, subs: 0.36 },
  { date: "2024-01-03", iap: 0.19, ads: 0.12, subs: 0.34 },
  { date: "2024-01-04", iap: 0.22, ads: 0.15, subs: 0.37 },
  { date: "2024-01-05", iap: 0.23, ads: 0.16, subs: 0.38 },
  { date: "2024-01-06", iap: 0.24, ads: 0.17, subs: 0.39 },
  { date: "2024-01-07", iap: 0.22, ads: 0.15, subs: 0.37 },
  { date: "2024-01-08", iap: 0.25, ads: 0.18, subs: 0.40 },
  { date: "2024-01-09", iap: 0.26, ads: 0.19, subs: 0.41 },
  { date: "2024-01-10", iap: 0.24, ads: 0.17, subs: 0.39 },
  { date: "2024-01-11", iap: 0.27, ads: 0.20, subs: 0.42 },
  { date: "2024-01-12", iap: 0.28, ads: 0.21, subs: 0.43 },
  { date: "2024-01-13", iap: 0.26, ads: 0.19, subs: 0.41 },
  { date: "2024-01-14", iap: 0.29, ads: 0.22, subs: 0.44 },
  { date: "2024-01-15", iap: 0.30, ads: 0.23, subs: 0.45 },
  { date: "2024-01-16", iap: 0.28, ads: 0.21, subs: 0.43 },
  { date: "2024-01-17", iap: 0.31, ads: 0.24, subs: 0.46 },
  { date: "2024-01-18", iap: 0.32, ads: 0.25, subs: 0.47 },
  { date: "2024-01-19", iap: 0.30, ads: 0.23, subs: 0.45 },
  { date: "2024-01-20", iap: 0.33, ads: 0.26, subs: 0.48 },
  { date: "2024-01-21", iap: 0.34, ads: 0.27, subs: 0.49 },
  { date: "2024-01-22", iap: 0.35, ads: 0.28, subs: 0.50 },
  { date: "2024-01-23", iap: 0.36, ads: 0.29, subs: 0.51 },
  { date: "2024-01-24", iap: 0.37, ads: 0.30, subs: 0.52 },
  { date: "2024-01-25", iap: 0.38, ads: 0.31, subs: 0.53 },
  { date: "2024-01-26", iap: 0.39, ads: 0.32, subs: 0.54 },
  { date: "2024-01-27", iap: 0.40, ads: 0.33, subs: 0.55 },
  { date: "2024-01-28", iap: 0.41, ads: 0.34, subs: 0.56 },
  { date: "2024-01-29", iap: 0.42, ads: 0.35, subs: 0.57 },
  { date: "2024-01-30", iap: 0.43, ads: 0.36, subs: 0.58 },
]

const chartConfig = {
  totalRevenue: {
    label: "Total Revenue",
    color: "hsl(var(--chart-1))",
  },
  iap: {
    label: "In-App Purchases",
    color: "hsl(var(--chart-2))",
  },
  ads: {
    label: "Ad Revenue",
    color: "hsl(var(--chart-3))",
  },
  subs: {
    label: "Subscriptions",
    color: "hsl(var(--chart-4))",
  },
}

export function ChartRevenue() {
  const [viewType, setViewType] = useState("playerAge")
  const [chartType, setChartType] = useState("revenue")
  const [dateRange, setDateRange] = useState("30d")
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDateRange("7d")
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const filteredData = chartData.slice(-parseInt(dateRange.replace("d", "")))

  const getChartData = () => {
    if (chartType === "revenue") {
      return filteredData
    } else if (chartType === "arpu") {
      if (viewType === "playerAge") {
        return arpuPlayerAgeData.slice(-parseInt(dateRange.replace("d", "")))
      } else if (viewType === "country") {
        return arpuCountryData.slice(-parseInt(dateRange.replace("d", "")))
      } else if (viewType === "revenueType") {
        return arpuRevenueTypeData.slice(-parseInt(dateRange.replace("d", "")))
      }
    }
    return filteredData
  }

  const getChartComponents = () => {
    const data = getChartData()
    
    if (chartType === "revenue") {
      // Line chart for Total Revenue
      return (
        <AreaChart
          data={data}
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
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Area
            dataKey="totalRevenue"
            type="natural"
            fill="hsl(var(--chart-1))"
            fillOpacity={0.4}
            stroke="hsl(var(--chart-1))"
            stackId="a"
          />
        </AreaChart>
      )
    } else {
      // Bar chart for ARPU with multiple data points
      return (
        <BarChart
          data={data}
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
            tickFormatter={(value) => `$${value}`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          {viewType === "playerAge" && (
            <>
              <Bar dataKey="d0" fill="hsl(220, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d1" fill="hsl(160, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d2d7" fill="hsl(40, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d8d15" fill="hsl(280, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d16d30" fill="hsl(320, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d31plus" fill="hsl(0, 70%, 50%)" radius={[4, 4, 0, 0]} />
            </>
          )}
          {viewType === "country" && (
            <>
              <Bar dataKey="us" fill="hsl(220, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="br" fill="hsl(160, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="in" fill="hsl(40, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="ge" fill="hsl(280, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="ca" fill="hsl(320, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="others" fill="hsl(0, 70%, 50%)" radius={[4, 4, 0, 0]} />
            </>
          )}
          {viewType === "revenueType" && (
            <>
              <Bar dataKey="iap" fill="hsl(220, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="ads" fill="hsl(160, 70%, 50%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="subs" fill="hsl(40, 70%, 50%)" radius={[4, 4, 0, 0]} />
            </>
          )}
        </BarChart>
      )
    }
  }

  return (
    <Card className="@container/card relative">
      <CardHeader>
        <CardTitle>Daily Revenue</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            {chartType === "revenue" ? "Total Revenue" : "Average Revenue per User"}
          </span>
          <span className="@[540px]/card:hidden">
            {chartType === "revenue" ? "Total Revenue" : "ARPU"}
          </span>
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
              <ToggleGroupItem value="revenueType">By Revenue Type</ToggleGroupItem>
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
                <SelectItem value="revenueType" className="rounded-lg">
                  By Revenue Type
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
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center">
            <ToggleGroup
              type="single"
              value={chartType}
              onValueChange={(value) => setChartType(value)}
              className="justify-center"
            >
              <ToggleGroupItem value="revenue">Total Revenue</ToggleGroupItem>
              <ToggleGroupItem value="arpu">ARPU</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <ChartContainer
            config={chartConfig}
            className="h-[200px] w-full"
          >
            {getChartComponents()}
          </ChartContainer>
        </div>
      </CardContent>
      <CardFooter className="flex items-center gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-medium leading-none">
          Revenue breakdown by source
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
                <li>• Revenue growth accelerating month-over-month</li>
                <li>• Subscription revenue driving 70% of total</li>
                <li>• Peak revenue days correlate with weekend activity</li>
                <li>• In-app purchases showing seasonal patterns</li>
              </ul>
            </div>
            <Separator orientation="vertical" className="hidden lg:block h-auto" />
            <Separator orientation="horizontal" className="lg:hidden" />
            <div className="flex-1">
              <h4 className="font-semibold mb-2">Top Recommendations</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Optimize subscription pricing tiers</li>
                <li>• Implement weekend promotion campaigns</li>
                <li>• Focus on retention for subscription growth</li>
                <li>• A/B test in-app purchase flows</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}