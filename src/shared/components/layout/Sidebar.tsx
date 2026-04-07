"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ReceiptText,
  CreditCard,
  ChefHat,
  ClipboardList,
  ShoppingBag,
  Armchair,
  DoorOpen,
  MonitorCheck,
  MessageSquare,
  LineChart,
  Package,
  BookOpen,
  Wallet,
  Users,
  Settings,
} from "lucide-react";

export const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Billing", href: "/billing", icon: ReceiptText },
  { name: "POS", href: "/pos", icon: CreditCard },
  { name: "Kitchen", href: "/kitchen", icon: ChefHat },
  { name: "Menu", href: "/menu", icon: ClipboardList },
  { name: "Online Orders", href: "/online-orders", icon: ShoppingBag },
  { name: "Tables", href: "/tables", icon: Armchair },
  { name: "Rooms", href: "/rooms", icon: DoorOpen },
  { name: "CMS", href: "/cms", icon: MonitorCheck },
  { name: "Reviews", href: "/reviews", icon: MessageSquare },
  { name: "Analytics", href: "/analytics", icon: LineChart },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Recipes", href: "/recipes", icon: BookOpen },
  { name: "Expenses", href: "/expenses", icon: Wallet },
  { name: "Staff", href: "/staff", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
  const pathname = usePathname() || "/"; 

  return (
    <aside className="w-[80px] lg:w-[240px] h-screen bg-surface text-text flex flex-col shadow-xl transition-all duration-300 border-r border-border modern-glass">
      <div className="h-16 flex items-center justify-center lg:justify-start px-4 lg:px-6 font-bold text-xl border-b border-border shrink-0 transition-colors">
        <span className="text-primary lg:hidden">A</span>
        <span className="hidden lg:inline text-primary">Adruva</span>
        <span className="hidden lg:inline ml-1 font-light text-text">RESTO</span>
      </div>

      <nav className="flex-1 overflow-y-auto w-full py-4 space-y-1 scrollbar-thin scrollbar-thumb-border">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-4 lg:px-6 py-3.5 transition-colors relative group ${
                isActive
                  ? "bg-surface-hover text-active"
                  : "text-text-muted hover:text-text hover:bg-surface-hover"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-active transition-colors"></div>
              )}
              <Icon
                className={`w-5 h-5 shrink-0 mx-auto lg:mx-0 transition-colors ${
                  isActive ? "text-active" : "text-text-muted group-hover:text-text"
                }`}
              />
              <span className={`ml-4 text-sm font-medium hidden lg:block transition-colors ${isActive ? "text-active" : ""}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border shrink-0 flex justify-center lg:justify-start transition-colors">
        <div className="w-10 h-10 lg:w-full lg:h-12 rounded-lg bg-surface-hover flex items-center justify-center text-xs text-text-muted transition-colors modern-rounded">
          <span className="lg:hidden">v1</span>
          <span className="hidden lg:inline">Adruva v1.0</span>
        </div>
      </div>
    </aside>
  );
};
