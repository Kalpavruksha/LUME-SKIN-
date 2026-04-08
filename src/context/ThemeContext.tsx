"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: "dark",
    toggleTheme: () => {},
    isDark: true,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        try {
            const stored = localStorage.getItem("lume-theme") as Theme | null;
            const preferred = stored || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
            setTheme(preferred);
            document.documentElement.setAttribute("data-theme", preferred);
        } catch {}
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(prev => {
            const next: Theme = prev === "dark" ? "light" : "dark";
            try {
                localStorage.setItem("lume-theme", next);
                document.documentElement.setAttribute("data-theme", next);
            } catch {}
            return next;
        });
    }, []);

    if (!mounted) return <>{children}</>;

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
