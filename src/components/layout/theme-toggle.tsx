
"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  // Set initial theme to system if not already set
  React.useEffect(() => {
    if (theme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        setTheme(systemTheme);
    }
  }, [theme, setTheme]);
  
  return (
    <div className="flex items-center space-x-2" style={{ transform: 'scale(0.6)'}}>
       <Sun className="h-5 w-5 cursor-pointer" onClick={toggleTheme} />
      <Switch 
        id="theme-toggle"
        checked={isDark}
        onCheckedChange={toggleTheme}
        aria-label="Toggle theme"
      />
      <Moon className="h-5 w-5 cursor-pointer" onClick={toggleTheme} />
    </div>
  )
}
