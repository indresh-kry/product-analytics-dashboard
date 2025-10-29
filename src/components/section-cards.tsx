import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function SectionCards() {
  return (
    <TooltipProvider>
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Daily Active Users</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            3,140
          </CardTitle>
          <CardAction>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="border-red-700 bg-red-50 text-red-700 dark:border-red-600 dark:bg-red-950 dark:text-red-400">
                  <IconTrendingDown />
                  -2%
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="bg-card border border-border text-card-foreground shadow-md">
                <p>Last 7 days average comparison</p>
              </TooltipContent>
            </Tooltip>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Daily players dropping <IconTrendingDown className="size-4" />
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Daily New Users</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            1,612
          </CardTitle>
          <CardAction>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="border-green-700 bg-green-50 text-green-700 dark:border-green-600 dark:bg-green-950 dark:text-green-400">
                  <IconTrendingUp />
                  +12%
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="bg-card border border-border text-card-foreground shadow-md">
                <p>Last 7 day average higher</p>
              </TooltipContent>
            </Tooltip>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            New user growth observed <IconTrendingUp className="size-4" />
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Daily Revenue</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $25.3
          </CardTitle>
          <CardAction>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="border-green-700 bg-green-50 text-green-700 dark:border-green-600 dark:bg-green-950 dark:text-green-400">
                  <IconTrendingUp />
                  +7%
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="bg-card border border-border text-card-foreground shadow-md">
                <p>Last 7 day average higher</p>
              </TooltipContent>
            </Tooltip>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Revenue growth erratic <IconTrendingUp className="size-4" />
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>ARPU</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $0.007
          </CardTitle>
          <CardAction>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="border-red-700 bg-red-50 text-red-700 dark:border-red-600 dark:bg-red-950 dark:text-red-400">
                  <IconTrendingDown />
                  -8%
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="bg-card border border-border text-card-foreground shadow-md">
                <p>Last 7 day average lower</p>
              </TooltipContent>
            </Tooltip>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Dip in new user ARPU <IconTrendingDown className="size-4" />
          </div>
        </CardFooter>
      </Card>
    </div>
    </TooltipProvider>
  )
}
