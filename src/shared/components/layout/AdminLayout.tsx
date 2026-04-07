"use client";

import React, { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { Bell, Search, UserCircle, Sun, Moon, Sparkles } from "lucide-react";
import { useTheme, Theme } from "../../providers/ThemeProvider";

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("modern");
    else setTheme("light");
  };

  return (
    <div className="flex h-screen w-full bg-bg overflow-hidden transition-colors duration-300">
      {/* Sidebar - Hidden on mobile, visible on md+ */}
      <div className="hidden md:block shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 shrink-0 bg-surface border-b border-border flex items-center justify-between px-4 md:px-6 z-10 transition-colors duration-300 modern-glass">
          <div className="text-xl font-bold md:hidden text-text">
            <span className="text-primary">Adruva</span> RESTO
          </div>
          
          <div className="hidden md:flex items-center bg-surface-hover rounded-lg px-3 py-2 w-72 transition-colors">
            <Search className="w-5 h-5 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none outline-none ml-2 text-sm w-full text-text placeholder-text-muted"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Theme Switcher Toggle */}
            {mounted && (
              <button 
                onClick={cycleTheme}
                className="relative p-2 text-text-muted hover:bg-surface-hover hover:text-text rounded-full transition-colors flex items-center justify-center"
                title={`Switch Theme (Current: ${theme})`}
              >
                {theme === "light" && <Sun className="w-5 h-5" />}
                {theme === "dark" && <Moon className="w-5 h-5" />}
                {theme === "modern" && <Sparkles className="w-5 h-5 text-active" />}
              </button>
            )}

            <button className="relative p-2 text-text-muted hover:bg-surface-hover hover:text-text rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-surface"></span>
            </button>
            
            <button className="flex items-center gap-2 hover:bg-surface-hover p-1.5 pr-3 rounded-full transition-colors">
              <UserCircle className="w-8 h-8 text-text-muted" />
              <span className="text-sm font-medium hidden md:block text-text">Admin</span>
            </button>
          </div>
        </header>

        {/* Main Content Scroll Area */}
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Bottom Nav - Visible ONLY on mobile */}
        <div className="md:hidden absolute bottom-0 left-0 right-0 z-20">
          <BottomNav />
        </div>
      </div>
    </div>
  );
};
