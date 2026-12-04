import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "system" | "light" | "dark";
const KEY = "saq-theme";
const NEXT: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };
const ICON = { system: Monitor, light: Sun, dark: Moon } as const;
const NAME = { system: "System", light: "Light", dark: "Dark" } as const;

function stored(): Theme {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

/** One button cycles System → Light → Dark; "system" follows prefers-color-scheme. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(stored);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }, [theme]);
  const Icon = ICON[theme];
  const next = NEXT[theme];
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={`Colour theme: ${NAME[theme]}. Switch to ${NAME[next]}`}
      title={`Theme: ${NAME[theme]}`}
      onClick={() => setTheme(next)}
    >
      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
    </button>
  );
}
