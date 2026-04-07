"use client";

import React, { useState, useEffect, useMemo } from "react";
import { getMenuItems, getCategories, getCmsBanners } from "@/services/api";
import { MenuItem, Category, Banner } from "@/data/mockData";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { useCustomerUI } from "../context/CustomerUIProvider";
import { Search, ShoppingBag, Plus, Minus, Flame, Leaf, Utensils } from "lucide-react";

export const MenuScreen = () => {
  const { addToCart, cart, cartCount, setIsCartOpen } = useCustomerUI();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [itemsRes, catsRes, bannersRes] = await Promise.all([
          getMenuItems(),
          getCategories(),
          getCmsBanners()
        ]);
        if (itemsRes.success) setItems(itemsRes.data);
        if (catsRes.success) setCategories(catsRes.data);
        if (bannersRes.success) setBanners(bannersRes.data.filter(b => b.status === "active"));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesCategory = activeCategory === "all" || item.categoryId === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && item.isActive;
    });
  }, [items, activeCategory, searchQuery]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="text-text-muted animate-pulse font-medium">Preparing your digital menu...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg pb-32">
      {/* Header & Search */}
      <div className="sticky top-0 z-20 bg-bg/80 backdrop-blur-xl border-b border-border p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-text italic uppercase tracking-tighter">Adruva Resto</h1>
            <p className="text-xs text-text-muted font-bold flex items-center gap-1">
              <Utensils size={10} className="text-primary"/> TABLE T1 • GROUND FLOOR
            </p>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative h-10 w-10 rounded-full bg-surface-hover flex items-center justify-center text-text transition-transform active:scale-90"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-bg shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for dishes, drinks..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-hover border-border border rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
              activeCategory === "all" 
                ? "bg-primary border-primary text-white shadow-xl shadow-primary/20" 
                : "bg-surface border-border text-text-muted hover:border-primary/40"
            }`}
          >
            All Items
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                activeCategory === cat.id 
                  ? "bg-primary border-primary text-white shadow-xl shadow-primary/20" 
                  : "bg-surface border-border text-text-muted hover:border-primary/40"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Promos */}
        {activeCategory === "all" && searchQuery === "" && banners.length > 0 && (
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
            {banners.map(banner => (
              <div 
                key={banner.id}
                className={`shrink-0 w-[85%] p-5 rounded-3xl bg-gradient-to-br ${banner.bgGradient} text-white shadow-xl relative overflow-hidden`}
              >
                <div className="relative z-10 space-y-1 max-w-[70%]">
                  <h3 className="font-black italic uppercase leading-none">{banner.title}</h3>
                  <p className="text-[10px] opacity-90 font-medium">{banner.tagline}</p>
                  <Button variant="ghost" className="bg-white/20 hover:bg-white/30 border-none text-white text-[10px] h-7 px-3 mt-2 rounded-full">
                    View Offer
                  </Button>
                </div>
                <div className="absolute right-[-10px] bottom-[-10px] opacity-20 text-6xl rotate-12">
                  {banner.icon}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Item Grid */}
        <div className="grid grid-cols-1 gap-4">
          <h2 className="text-sm font-black text-text uppercase tracking-widest flex items-center gap-2">
            <Utensils size={14} className="text-primary" />
            {activeCategory === "all" ? "Recommended for you" : categories.find(c => c.id === activeCategory)?.name}
          </h2>

          {filteredItems.map(item => {
            const inCart = cart.find(i => i.id === item.id);
            return (
              <Card key={item.id} className="p-3 bg-surface/50 backdrop-blur-xl border-white/5 flex gap-4 group active:scale-[0.98] transition-transform">
                <div className="h-24 w-24 rounded-2xl bg-surface-hover flex items-center justify-center text-3xl shrink-0">
                  {/* Mock image placeholder */}
                  {item.categoryId === "c3" ? "🥤" : "🍲"}
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-text group-hover:text-primary transition-colors">{item.name}</h3>
                      {item.nutritionalInfo && item.nutritionalInfo.calories < 300 && (
                        <Leaf size={14} className="text-success" />
                      )}
                    </div>
                    {item.nutritionalInfo && (
                      <div className="flex items-center gap-2 text-[10px] text-text-muted">
                        <Flame size={10} className="text-primary" /> {item.nutritionalInfo.calories} kcal
                        <span>•</span>
                        {item.nutritionalInfo.protein}g P
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-primary italic">₹{item.price}</p>
                    {inCart ? (
                      <div className="bg-primary/10 border border-primary/20 rounded-xl px-2 py-1 flex items-center gap-3">
                        <button className="text-primary hover:scale-110"><Minus size={14} /></button>
                        <span className="text-xs font-black text-primary">{inCart.qty}</span>
                        <button className="text-primary hover:scale-110" onClick={() => addToCart(item)}><Plus size={14} /></button>
                      </div>
                    ) : (
                      <Button 
                        size="sm" 
                        variant="primary" 
                        className="rounded-xl px-4 h-8 text-[10px] font-black uppercase tracking-wider"
                        onClick={() => addToCart(item)}
                      >
                        Add +
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-muted font-bold">No results for &quot;{searchQuery}&quot;</p>
            <p className="text-xs text-text-muted/60 mt-1">Try another keyword.</p>
          </div>
        )}
      </div>

      {/* Persistent "View Cart" Sticky bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-4 right-4 z-30">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-primary text-white p-4 rounded-2xl shadow-2xl shadow-primary/40 flex items-center justify-between animate-in slide-in-from-bottom duration-500"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center font-black">
                {cartCount}
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold opacity-80 uppercase leading-none">View your bag</p>
                <p className="text-xs font-black uppercase tracking-tight">Checkout Items</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold opacity-80 leading-none">Total Value</p>
              <p className="text-lg font-black italic">₹{cart.reduce((s, i) => s + (i.price * i.qty), 0)}</p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
