"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../shared/components/ui/Table";
import { Badge } from "../../../shared/components/ui/Badge";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useModal, useDrawer } from "../../../providers/UIProvider";
import { getRecipes, saveRecipe, getInventory } from "../../../services/api";
import { Recipe, InventoryItem, RecipeIngredient } from "../../../data/mockData";
import { 
  ChefHat, 
  Plus, 
  Search, 
  ArrowUpDown, 
  Calculator,
  MoreVertical,
  FlaskConical,
  Scale,
  TrendingUp,
  TrendingDown,
  Globe,
  Trash2,
  Edit2
} from "lucide-react";

export const RecipesScreen = () => {
  const toast = useToast();
  const { openDrawer, closeDrawer } = useDrawer();

  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [resRec, resInv] = await Promise.all([getRecipes(), getInventory()]);
      if (resRec.success) setRecipes(resRec.data);
      if (resInv.success) setInventory(resInv.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Helper to calculate cost for a single recipe
  const calculateCost = useCallback((ingredients: RecipeIngredient[]) => {
    return ingredients.reduce((total, ing) => {
      const invItem = inventory.find(i => i.id === ing.inventoryItemId);
      return total + (invItem ? invItem.price * ing.quantity : 0);
    }, 0);
  }, [inventory]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [recipes, searchQuery]);

  const handleEditRecipe = (recipe?: Recipe) => {
    const isNew = !recipe;
    let localIngredients = recipe ? [...recipe.ingredients] : [];
    
    openDrawer({
      side: "right",
      title: isNew ? "Create New Recipe" : `Edit: ${recipe.name}`,
      className: "max-w-xl",
      content: (
        <RecipeEditor 
            initialRecipe={recipe} 
            inventory={inventory} 
            onSave={async (updatedRecipe) => {
                const res = await saveRecipe(updatedRecipe);
                if (res.success) {
                    setRecipes(prev => isNew ? [...prev, res.data] : prev.map(r => r.id === res.data.id ? res.data : r));
                    toast.success(`Recipe ${isNew ? 'created' : 'updated'}!`);
                    closeDrawer();
                }
            }}
        />
      )
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER & ANALYTICS */}
       <div className="flex flex-col space-y-6 p-4 md:p-6 shrink-0 border-b border-border/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h1 className="text-2xl font-bold text-text flex items-center gap-2"><ChefHat className="w-6 h-6 text-primary" /> Recipe Management</h1>
                <p className="text-sm text-text-muted mt-1">Cross-link ingredients and monitor food cost ROI.</p>
             </div>
             <Button variant="primary" className="h-11 font-bold" onClick={() => handleEditRecipe()}><Plus className="w-4 h-4 mr-2" /> New Recipe</Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Avg Food Cost %</p>
                <div className="flex items-center gap-2 mt-1">
                    <p className="text-2xl font-black text-text">28.4%</p>
                    <Badge variant="success" className="text-[10px] px-1.5"><TrendingDown size={10} className="mr-1" /> 2.1%</Badge>
                </div>
             </Card>
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Total Recipes</p>
                <p className="text-2xl font-black text-text mt-1">{recipes.length}</p>
             </Card>
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Under-Costed (Low Margin)</p>
                <p className="text-2xl font-black text-danger mt-1">3 Alerts</p>
             </Card>
             <Card className="p-4 border-none shadow-sm bg-linear-to-br from-surface to-surface-hover">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Shared Recipes</p>
                <p className="text-2xl font-black text-primary mt-1">12 Outlets</p>
             </Card>
          </div>
       </div>

       {loading ? (
          <div className="p-6 space-y-4"><Skeleton className="h-64" /><Skeleton className="h-10 w-full" /></div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden bg-surface-hover/20">
             
             {/* SEARCH & FILTERS */}
             <div className="flex items-center p-4 bg-surface border-b border-border/50">
                <div className="relative w-full max-w-md">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                   <input 
                      type="text" 
                      placeholder="Search recipes (e.g. Paneer Butter Masala)..." 
                      className="w-full h-11 pl-10 pr-4 bg-surface-hover border border-border rounded-xl text-sm outline-none focus:border-primary transition-colors"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                   />
                </div>
             </div>

             {/* LIST AREA */}
             <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                   {filteredRecipes.map(recipe => {
                      const cost = calculateCost(recipe.ingredients);
                      const costPercent = (cost / recipe.sellingPrice) * 100;
                      
                      return (
                         <Card key={recipe.id} className="bg-surface border border-border hover:shadow-xl transition-all group overflow-hidden flex flex-col h-full">
                            <div className="p-5 flex-1">
                               <div className="flex justify-between items-start mb-4">
                                  <div>
                                     <Badge variant="default" className="mb-2">{recipe.category}</Badge>
                                     <h3 className="text-lg font-bold text-text leading-tight">{recipe.name}</h3>
                                  </div>
                                  <div className="flex items-center gap-1">
                                     {recipe.isShared && <Globe className="w-4 h-4 text-primary" />}
                                     <button className="p-1 hover:bg-surface-hover rounded-lg"><MoreVertical className="w-4 h-4" /></button>
                                  </div>
                               </div>

                               <div className="grid grid-cols-2 gap-4 mb-6">
                                  <div className="p-3 bg-surface-hover rounded-xl border border-border/50">
                                     <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Selling Price</p>
                                     <p className="font-black text-text">₹{recipe.sellingPrice}</p>
                                  </div>
                                  <div className="p-3 bg-surface-hover rounded-xl border border-border/50">
                                     <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Production Cost</p>
                                     <p className="font-black text-text">₹{cost.toFixed(2)}</p>
                                  </div>
                               </div>

                               <div className="space-y-3">
                                  <div className="flex justify-between items-end">
                                     <p className="text-xs font-bold text-text-muted">Food Cost Efficiency</p>
                                     <p className={`text-sm font-black ${costPercent > 35 ? 'text-danger' : 'text-success'}`}>{costPercent.toFixed(1)}%</p>
                                  </div>
                                  <div className="h-2 bg-surface-hover rounded-full overflow-hidden flex">
                                     <div 
                                        className={`h-full transition-all duration-1000 ${costPercent > 35 ? 'bg-danger' : 'bg-success'}`} 
                                        style={{ width: `${Math.min(costPercent, 100)}%` }} 
                                     />
                                  </div>
                               </div>
                            </div>
                            
                            <div className="p-3 bg-surface-hover border-t border-border mt-auto flex gap-2">
                               <Button variant="secondary" className="flex-1 text-xs h-9" onClick={() => handleEditRecipe(recipe)}><Edit2 size={14} className="mr-2" /> Edit Recipe</Button>
                               <Button variant="ghost" className="px-3 h-9 text-danger hover:bg-danger/10"><Trash2 size={16} /></Button>
                            </div>
                         </Card>
                      );
                   })}
                </div>
             </div>
          </div>
       )}
    </div>
  );
};

/**
 * RECIPE EDITOR COMPONENT
 */
const RecipeEditor = ({ initialRecipe, inventory, onSave }: { initialRecipe?: Recipe, inventory: InventoryItem[], onSave: (r: any) => void }) => {
    const [name, setName] = useState(initialRecipe?.name || "");
    const [category, setCategory] = useState(initialRecipe?.category || "Mains");
    const [portions, setPortions] = useState(initialRecipe?.portions || 1);
    const [sellingPrice, setSellingPrice] = useState(initialRecipe?.sellingPrice || 0);
    const [isShared, setIsShared] = useState(initialRecipe?.isShared || false);
    const [ingredients, setIngredients] = useState<RecipeIngredient[]>(initialRecipe?.ingredients || []);

    const totalCost = useMemo(() => {
        return ingredients.reduce((total, ing) => {
            const item = inventory.find(i => i.id === ing.inventoryItemId);
            return total + (item ? item.price * ing.quantity : 0);
        }, 0);
    }, [ingredients, inventory]);

    const margin = sellingPrice - totalCost;
    const marginPercent = sellingPrice > 0 ? (margin / sellingPrice) * 100 : 0;

    const addIngredient = () => {
        if(inventory.length > 0) {
            setIngredients([...ingredients, { inventoryItemId: inventory[0].id, quantity: 1, unit: inventory[0].unit }]);
        }
    };

    const updateIngredient = (index: number, key: keyof RecipeIngredient, value: any) => {
        const newIngs = [...ingredients];
        if (key === 'inventoryItemId') {
            const item = inventory.find(i => i.id === value);
            newIngs[index] = { ...newIngs[index], [key]: value, unit: item?.unit || "" };
        } else {
            newIngs[index] = { ...newIngs[index], [key]: value };
        }
        setIngredients(newIngs);
    };

    const removeIngredient = (index: number) => {
        setIngredients(ingredients.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="space-y-4">
                <div>
                   <label className="text-sm font-bold text-text mb-1 block">Recipe Name</label>
                   <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Signature Butter Chicken" className="h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-bold text-text mb-1 block">Standard Portions</label>
                        <Input type="number" value={portions} onChange={(e) => setPortions(Number(e.target.value))} className="h-12" />
                    </div>
                    <div>
                        <label className="text-sm font-bold text-text mb-1 block">Selling Price (INR)</label>
                        <Input type="number" value={sellingPrice} onChange={(e) => setSellingPrice(Number(e.target.value))} className="h-12" />
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0 bg-surface-hover/30 rounded-2xl border border-border p-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold flex items-center gap-2"><FlaskConical className="w-4 h-4 text-primary" /> Ingredients ({ingredients.length})</h3>
                    <Button variant="ghost" size="sm" onClick={addIngredient} className="text-primary font-bold h-8"><Plus size={14} className="mr-1" /> Add</Button>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {ingredients.map((ing, idx) => (
                        <div key={idx} className="flex gap-2 items-end">
                            <div className="flex-1">
                                <select 
                                    value={ing.inventoryItemId} 
                                    onChange={(e) => updateIngredient(idx, "inventoryItemId", e.target.value)}
                                    className="w-full h-10 px-3 bg-surface border border-border rounded-xl text-sm"
                                >
                                    {inventory.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                                </select>
                            </div>
                            <div className="w-24">
                                <Input 
                                    type="number" 
                                    value={ing.quantity} 
                                    onChange={(e) => updateIngredient(idx, "quantity", Number(e.target.value))}
                                    className="h-10" 
                                />
                            </div>
                            <div className="w-16">
                                <p className="text-xs h-10 flex items-center justify-center font-bold text-text-muted">{ing.unit}</p>
                            </div>
                            <Button variant="ghost" className="h-10 w-10 p-0 text-danger" onClick={() => removeIngredient(idx)}><Trash2 size={14} /></Button>
                        </div>
                    ))}
                    {ingredients.length === 0 && <p className="text-xs text-center py-10 text-text-muted italic">Click + Add to start mapping ingredients</p>}
                </div>
            </div>

            <Card className="p-4 bg-primary/5 border border-primary/20 space-y-3">
                <div className="flex justify-between items-center">
                    <p className="text-sm font-bold flex items-center gap-2"><Calculator size={16} /> Cost Breakdown</p>
                    <Badge variant={marginPercent > 60 ? 'success' : 'info'}>Margin: {marginPercent.toFixed(1)}%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Total Production Cost</span>
                    <span className="font-bold">₹{totalCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg">
                    <span className="font-black text-text">Gross Margin</span>
                    <span className="font-black text-primary">₹{margin.toFixed(2)}</span>
                </div>

                <div className="pt-3 border-t border-primary/10 mt-2">
                    <p className="text-[10px] font-bold text-text-muted uppercase mb-2">Estimated Nutrition (per portion)</p>
                    <div className="grid grid-cols-4 gap-2">
                        <div className="text-center">
                            <p className="text-[10px] text-text-muted">Cals</p>
                            <p className="text-xs font-bold text-text">420</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] text-text-muted">Prot</p>
                            <p className="text-xs font-bold text-text">18g</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] text-text-muted">Carbs</p>
                            <p className="text-xs font-bold text-text">32g</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] text-text-muted">Fat</p>
                            <p className="text-xs font-bold text-text">12g</p>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="flex gap-3">
                <div className="flex items-center gap-2 mr-auto">
                    <input type="checkbox" checked={isShared} onChange={(e) => setIsShared(e.target.checked)} id="shared-check" className="accent-primary" />
                    <label htmlFor="shared-check" className="text-xs font-bold text-text-muted flex items-center"><Globe size={12} className="mr-1" /> Share Across Outlets</label>
                </div>
                <Button variant="primary" className="flex-1 h-12 font-bold" onClick={() => onSave({
                    id: initialRecipe?.id,
                    name,
                    category,
                    portions,
                    sellingPrice,
                    isShared,
                    ingredients
                })}>Save Recipe</Button>
            </div>
        </div>
    );
};
