"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";

import { Button } from "@/components/ui/button";

function getStoredTheme() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("theme") === "dark";
}

export function ThemeToggle() {
  const [dark, setDark] = useState(getStoredTheme);

  // Re-applies the .dark class after React clears <html> attributes on the dev Strict Mode remount.
  // No-op in production.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggle() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <Button type="button" variant="outline" size="icon" onClick={toggle} aria-label="Toggle theme">
      {dark ? <Moon /> : <Sun />}
    </Button>
  );
}
