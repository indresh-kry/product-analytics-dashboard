"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Product Manager",
    email: "pm@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Overview",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "User Analytics",
      url: "/dashboard/users",
      icon: IconUsers,
    },
    {
      title: "Product Metrics",
      url: "/dashboard/metrics",
      icon: IconChartBar,
    },
    {
      title: "Forecasting",
      url: "/dashboard/forecasting",
      icon: IconReport,
    },
    {
      title: "Segmentation",
      url: "/dashboard/segments",
      icon: IconListDetails,
    },
  ],
  navClouds: [
    {
      title: "Data Sources",
      icon: IconDatabase,
      isActive: true,
      url: "#",
      items: [
        {
          title: "User Events",
          url: "#",
        },
        {
          title: "Revenue Data",
          url: "#",
        },
      ],
    },
    {
      title: "Reports",
      icon: IconFileDescription,
      url: "#",
      items: [
        {
          title: "Daily Reports",
          url: "#",
        },
        {
          title: "Weekly Summaries",
          url: "#",
        },
      ],
    },
    {
      title: "Insights",
      icon: IconFileAi,
      url: "#",
      items: [
        {
          title: "AI Insights",
          url: "#",
        },
        {
          title: "Trend Analysis",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "#",
      icon: IconSearch,
    },
  ],
  documents: [
    {
      name: "Data Library",
      url: "#",
      icon: IconDatabase,
    },
    {
      name: "Reports",
      url: "#",
      icon: IconReport,
    },
    {
      name: "Word Assistant",
      url: "#",
      icon: IconFileWord,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Product Analytics</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
