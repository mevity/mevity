
"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Switch } from "@/components/ui/switch"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  const toggleTheme = (checked: boolean) => {
    setTheme(checked ? "dark" : "light")
  }
  
  return (
    <div className="flex items-center space-x-2" style={{ transform: 'scale(0.6)'}}>
       <Sun className="h-5 w-5 cursor-pointer" onClick={() => toggleTheme(false)} />
      <Switch 
        id="theme-toggle"
        checked={theme === 'dark'}
        onCheckedChange={toggleTheme}
        aria-label="Toggle theme"
      />
      <Moon className="h-5 w-5 cursor-pointer" onClick={() => toggleTheme(true)} />
    </div>
  )
}
