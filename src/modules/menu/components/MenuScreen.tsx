 and "use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { useToast, useModal } from "../../../providers/UIProvider";
import { getCategories, getMenuItems } from "../../../services/api";
import { MenuItem, Category } from "../../../data/mockData";
import Image from "next/image";
import { 
  Search, Plus, Settings2, Edit3, Image as ImageIcon, Download, 
  Trash2, Package, GripVertical, Info
} from "lucide-react";
import { CategoryModal } from "./CategoryModal";
import { ItemEditorModal } from "./ItemEditorModal";
import { ComboModal } from "./ComboModal";

export const MenuScreen = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();

  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeCategoryId, setActiveCategoryId] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch Data on mount
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const [catRes, itemRes] = await Promise.all([
          getCategories(), 
          getMenuItems()
        ]);
        
        if (catRes.success && itemRes.success) {
          setCategories(catRes.data);
          setItems(itemRes.data);
        }
      } catch (err) {
        console.error("Failed to fetch menu data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenuData();
  }, []);

  const handleCreateCategory = () => {
    openModal({
      title: "Add Category",
      content: (
        <CategoryModal 
          onSave={(name: string) => toast.success(`Category "${name}" created`)} 
          onClose={closeModal} 
        />
      )
    });
  };

  const handleEditItem = (item?: MenuItem) => {
    openModal({
      title: item ? "Edit Menu Item" : "Add Menu Item",
      content: (
        <ItemEditorModal 
          item={item} 
          categories={categories} 
          onSave={() => toast.success("Item saved successfully")} 
          onClose={closeModal} 
        />
      )
    });
  };

  const handleCreateCombo = () => {
    openModal({
      title: "Create Combo",
      content: (
        <ComboModal 
          items={items} 
          onSave={() => toast.success("Combo created successfully")} 
          onClose={closeModal} 
        />
      )
    });
  };

  const filteredItems = items.filter(item => 
    (activeCategoryId === "All" || item.categoryId === activeCategoryId) &&
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#F8FAFC]">
       {/* HIGH-FIDELITY HEADER */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-white border-b border-gray-100 z-10 shrink-0">
         <div>
           <h1 className="text-2xl font-black text-gray-900 tracking-tight">Menu Manager</h1>
           <p className="text-sm font-medium text-gray-400 mt-1 flex items-center gap-2">
             Manage categories, item pricing, stock visibility & more
             <Info size={14} className="text-primary/60 cursor-help" />
           </p>
         </div>
         
         <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
           <Button variant="secondary" className="h-11 px-6 font-bold bg-gray-50 border-gray-200">
             <Download size={18} className="mr-2 opacity-60" />
             Import CSV
           </Button>
           <Button 
             variant="primary" 
             className="h-11 px-6 font-bold bg-[#FF5C00] hover:bg-[#E65300] shadow-lg shadow-primary/20"
             onClick={handleCreateCategory}
           >
             <Plus size={18} className="mr-2" />
             Category
           </Button>
           <Button 
             variant="primary" 
             className="h-11 px-6 font-bold bg-[#FF5C00] hover:bg-[#E65300] shadow-lg shadow-primary/20"
             onClick={() => handleEditItem()}
           >
             <Plus size={18} className="mr-2" />
             Item
           </Button>
           <Button 
             variant="primary" 
             className="h-11 px-6 font-bold bg-[#FF5C00] hover:bg-[#E65300] shadow-lg shadow-primary/20"
             onClick={handleCreateCombo}
           >
             <Plus size={18} className="mr-2" />
             Combo
           </Button>
         </div>
       </div>

       {/* CATALOG VIEW */}
       {loading ? (
          <div className="flex-1 p-8 space-y-6 overflow-hidden">
            <Skeleton className="h-14 w-full rounded-2xl" />
            <div className="grid md:grid-cols-4 gap-8">
              <Skeleton className="h-[60vh] rounded-3xl hidden md:block" />
              <div className="col-span-3 space-y-4">
                 {[1,2,3,4].map(k => <Skeleton key={k} className="h-24 w-full rounded-2xl" />)}
              </div>
            </div>
          </div>
       ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden p-6 gap-8">
            
            {/* CATEGORY SIDEBAR */}
            <div className="w-full md:w-80 shrink-0 flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-none">
              <div 
                onClick={() => setActiveCategoryId("All")}
                className={`p-5 rounded-3xl border-2 transition-all cursor-pointer relative overflow-hidden group ${
                  activeCategoryId === "All" 
                    ? "bg-[#FF5C00] border-[#FF5C00] shadow-2xl shadow-[#FF5C00]/30" 
                    : "bg-white border-gray-100 hover:border-[#FF5C00]/40"
                }`}
              >
                <div className="relative z-10 flex flex-col gap-1">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${activeCategoryId === 'All' ? 'text-white/60' : 'text-gray-400'}`}>Overview</span>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-black tracking-tight ${activeCategoryId === 'All' ? 'text-white' : 'text-gray-900'}`}>All Items</h3>
                    <div className={`p-2 rounded-xl ${activeCategoryId === 'All' ? 'bg-white/20 text-white' : 'bg-gray-50 text-gray-400'}`}>
                      <Package size={20} />
                    </div>
                  </div>
                  <p className={`text-xs font-bold ${activeCategoryId === 'All' ? 'text-white/80' : 'text-gray-500'}`}>{items.length} dishes in total</p>
                </div>
                {activeCategoryId === 'All' && (
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Package size={80} className="text-white" />
                  </div>
                )}
              </div>

              {categories.map((cat) => (
                <div 
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center justify-between group ${
                    activeCategoryId === cat.id 
                      ? "bg-white border-[#FF5C00] shadow-xl" 
                      : "bg-white border-gray-100 hover:border-[#FF5C00]/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                       activeCategoryId === cat.id ? "bg-[#FF5C00] text-white" : "bg-gray-50 text-gray-400 group-hover:bg-[#FF5C00]/10 group-hover:text-[#FF5C00]"
                    }`}>
                       <GripVertical size={18} className="opacity-40" />
                    </div>
                    <div>
                      <h4 className={`font-black text-sm tracking-tight ${activeCategoryId === cat.id ? 'text-[#FF5C00]' : 'text-gray-900'}`}>{cat.name}</h4>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{cat.itemCount || 0} Items</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-50 opacity-0 group-hover:opacity-100">
                    <Settings2 size={16} className="text-gray-400" />
                  </Button>
                </div>
              ))}
            </div>

            {/* MAIN ITEM AREA */}
            <div className="flex-1 flex flex-col gap-6 overflow-hidden">
               {/* SEARCHBAR GLASS */}
               <div className="relative group">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-[#FF5C00] transition-colors" />
                 <input 
                   value={searchQuery}
                   onChange={e => setSearchQuery(e.target.value)}
                   placeholder="Search by item name or description..." 
                   className="w-full h-16 pl-14 pr-6 rounded-3xl border-2 border-transparent bg-white shadow-sm font-bold text-gray-900 focus:outline-none focus:border-[#FF5C00]/20 focus:ring-4 focus:ring-[#FF5C00]/5 transition-all text-sm placeholder:text-gray-300"
                 />
               </div>

               <div className="flex-1 overflow-y-auto space-y-4 pb-20 scrollbar-thin">
                 {filteredItems.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-white rounded-[32px] border border-gray-100 p-4 transition-all hover:border-[#FF5C00]/20 hover:shadow-xl hover:shadow-gray-200/50 group flex flex-col md:flex-row items-center gap-6"
                    >
                      {/* Image Placeholder */}
                      <div className="w-full md:w-32 h-32 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center gap-2 text-gray-300 shrink-0 overflow-hidden relative">
                         {item.image ? (
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                         ) : (
                           <>
                             <ImageIcon size={24} opacity={0.5} />
                             <span className="text-[9px] font-black uppercase tracking-widest">No Image</span>
                           </>
                         )}
                         <div className="absolute top-2 left-2">
                            <span className={`flex h-4 w-4 rounded-full border-2 ${item.isVeg ? 'bg-green-500/10 border-green-500' : 'bg-red-500/10 border-red-500'} flex items-center justify-center`}>
                              <div className={`h-1.5 w-1.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                            </span>
                         </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0 space-y-1 text-center md:text-left">
                         <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-1">
                            {item.tags?.map(tag => (
                              <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-gray-50 text-gray-400 rounded-lg">{tag}</span>
                            ))}
                         </div>
                         <h4 className="text-lg font-black text-gray-900 tracking-tight">{item.name}</h4>
                         <p className="text-xs font-medium text-gray-400 line-clamp-1 italic">{item.description || "Freshly prepared house special dish."}</p>
                         <div className="flex flex-col gap-1 pt-2">
                           <div className="flex items-center justify-center md:justify-start gap-3">
                              <span className="text-[10px] font-black text-teal-600 bg-teal-50 px-2 py-0.5 rounded-lg uppercase tracking-widest">In stock: {item.stockCount || 0}</span>
                              <span className="text-[10px] font-black text-[#FF5C00] bg-[#FF5C00]/5 px-2 py-0.5 rounded-lg uppercase tracking-widest">Available</span>
                           </div>
                         </div>
                      </div>

                      {/* Pricing & Actions */}
                      <div className="w-full md:w-auto flex md:flex-col items-center justify-between gap-4 border-t md:border-t-0 md:border-l border-gray-50 pt-4 md:pt-0 md:pl-8">
                         <div className="text-center md:text-right">
                            <div className="flex items-center gap-2 justify-center md:justify-end">
                               <span className="text-xl font-black text-gray-900">₹{item.price}</span>
                               {item.mrp && item.mrp > item.price && (
                                 <span className="text-xs text-gray-300 line-through font-bold">₹{item.mrp}</span>
                               )}
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Tax Inclusive</p>
                         </div>

                         <div className="flex items-center gap-2">
                           <Button 
                             onClick={() => handleEditItem(item)}
                             variant="secondary" 
                             className="h-11 w-11 p-0 rounded-2xl bg-gray-50 border-gray-100 hover:border-primary/30 text-gray-400 hover:text-primary transition-all"
                           >
                             <Edit3 size={18} />
                           </Button>
                           <Button 
                             variant="secondary" 
                             className="h-11 w-11 p-0 rounded-2xl bg-gray-50 border-gray-100 hover:border-red-200 text-gray-400 hover:text-red-500 transition-all"
                           >
                             <Trash2 size={18} />
                           </Button>
                         </div>
                      </div>
                    </div>
                 ))}
               </div>
            </div>

          </div>
       )}
    </div>
  );
};
