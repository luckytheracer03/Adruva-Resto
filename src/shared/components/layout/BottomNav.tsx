"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ReceiptText, ChefHat, ClipboardList, Menu } from "lucide-react";

export const BottomNav = () => {
  const pathname = usePathname() || "/"; 

  // Priority mobile icons (Max 5 as per rules)
  const priorityItems = [
    { name: "Dash", href: "/", icon: LayoutDashboard },
    { name: "Billing", href: "/billing", icon: ReceiptText },
    { name: "Kitchen", href: "/kitchen", icon: ChefHat },
    { name: "Menu", href: "/menu", icon: ClipboardList },
    { name: "More", href: "/more", icon: Menu }, // Overflow
  ];

  return (
    <nav className="h-[72px] pb-safe bg-surface border-t border-border flex justify-around items-center px-2 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] transition-colors modern-glass">
      {priorityItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 h-full pt-1 transition-colors ${
              isActive ? "text-primary" : "text-text-muted hover:text-text"
            }`}
          >
            <div className={`p-1.5 rounded-full mb-0.5 transition-colors ${isActive ? "bg-surface-hover" : ""}`}>
              <Icon 
                className={`w-6 h-6 transition-colors ${isActive ? "text-primary" : "text-text-muted"}`}
                fill={isActive ? "currentColor" : "none"} 
              />
            </div>
            <span className={`text-[10px] font-medium leading-none transition-colors ${isActive ? "font-bold text-primary" : ""}`}>
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
