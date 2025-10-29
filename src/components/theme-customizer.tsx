"use client"

import * as React from "react"
import { Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"

const themes = [
  { name: "Default", value: "default" },
  { name: "Blue", value: "blue" },
  { name: "Green", value: "green" },
  { name: "Purple", value: "purple" },
  { name: "Orange", value: "orange" },
  { name: "Red", value: "red" },
]

export function ThemeCustomizer() {
  const [currentTheme, setCurrentTheme] = React.useState("default")

  const applyTheme = (theme: string) => {
    setCurrentTheme(theme)
    // Apply theme-specific CSS variables
    const root = document.documentElement
    
    switch (theme) {
      case "blue":
        root.style.setProperty("--primary", "hsl(221.2 83.2% 53.3%)")
        root.style.setProperty("--primary-foreground", "hsl(210 40% 98%)")
        break
      case "green":
        root.style.setProperty("--primary", "hsl(142.1 76.2% 36.3%)")
        root.style.setProperty("--primary-foreground", "hsl(355.7 100% 97.3%)")
        break
      case "purple":
        root.style.setProperty("--primary", "hsl(262.1 83.3% 57.8%)")
        root.style.setProperty("--primary-foreground", "hsl(210 40% 98%)")
        break
      case "orange":
        root.style.setProperty("--primary", "hsl(24.6 95% 53.1%)")
        root.style.setProperty("--primary-foreground", "hsl(60 9.1% 97.8%)")
        break
      case "red":
        root.style.setProperty("--primary", "hsl(0 84.2% 60.2%)")
        root.style.setProperty("--primary-foreground", "hsl(210 40% 98%)")
        break
      default:
        root.style.setProperty("--primary", "hsl(222.2 84% 4.9%)")
        root.style.setProperty("--primary-foreground", "hsl(210 40% 98%)")
    }
  }

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Palette className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">Customize theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {themes.map((theme) => (
            <DropdownMenuItem 
              key={theme.value}
              onClick={() => applyTheme(theme.value)}
              className={currentTheme === theme.value ? "bg-accent" : ""}
            >
              {theme.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <ThemeToggle />
    </div>
  )
}
