import React from "react";
import { Link, useLocation } from "react-router";
import { useTheme } from "../theme/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function Nav() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  
  const links: { label: string; path: string }[] = [
    { label: "Home", path: "/" },
    { label: "Works", path: "/works" },
    { label: "About", path: "/about" },
    { label: "Blog", path: "/blog" },
  ];

  const cycleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const getThemeIcon = () => {
    return theme === "light" ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border-light-8">
      <div className="max-w-6xl mx-auto px-8 h-[60px] flex items-center justify-between">
        <Link
          to="/"
          className="hover:opacity-60 transition-opacity"
        >
          <img
            key={theme}
            src={theme === "dark" ? "/whitelogo.png" : "/blacklogo.png"}
            alt="JC Enero"
            className="h-8"
          />
        </Link>
        <nav className="flex items-center gap-7">
          {links.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className={`text-[13px] font-medium tracking-[-0.01em] pb-px transition-colors relative ${
                location.pathname === path ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
              {location.pathname === path && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-foreground" />
              )}
            </Link>
          ))}
          <button
            onClick={cycleTheme}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
            title={`Current theme: ${theme}`}
          >
            {getThemeIcon()}
          </button>
        </nav>
      </div>
    </header>
  );
}
