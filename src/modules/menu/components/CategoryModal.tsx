"use client";

import React, { useState } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Input } from "../../../shared/components/ui/Input";
import { useToast } from "../../../providers/UIProvider";
import { ImagePlus, X } from "lucide-react";

interface CategoryModalProps {
  onSave: (name: string) => void;
  initialName?: string;
  onClose: () => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({ onSave, initialName = "", onClose }) => {
  const [name, setName] = useState(initialName);
  const toast = useToast();

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }
    onSave(name);
    onClose();
  };

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      {/* Circular Thumbnail Uploader */}
      <div className="relative group">
        <div className="w-32 h-32 rounded-full bg-surface-hover border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/50 transition-all overflow-hidden group-hover:bg-primary/5">
          <ImagePlus className="w-8 h-8 text-text-muted group-hover:text-primary transition-colors" />
        </div>
        <p className="text-[10px] text-text-muted mt-4 text-center max-w-[200px]">
          Circular thumbnail shown in the category sidebar
        </p>
      </div>

      <div className="w-full space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-text pl-1">Category name</label>
          <Input 
            value={name} 
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} 
            placeholder="e.g. Starters"
            className="h-12 border-border focus:border-primary/50"
          />
        </div>

        <Button 
          variant="primary" 
          className="w-full h-12 font-black uppercase tracking-widest bg-primary hover:bg-primary-dark shadow-lg shadow-primary/20"
          onClick={handleSave}
        >
          Save Category
        </Button>
      </div>
    </div>
  );
};
