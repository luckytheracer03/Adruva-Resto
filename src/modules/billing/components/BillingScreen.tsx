"use client";

import React, { useState } from "react";
import { Card } from "../../../shared/components/ui/Card";
import { Button } from "../../../shared/components/ui/Button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../shared/components/ui/Table";
import { Modal } from "../../../shared/components/ui/Modal";
import { Input } from "../../../shared/components/ui/Input";
import { Plus, Percent, Split, CreditCard, Banknote, Smartphone } from "lucide-react";

export const BillingScreen = () => {
  const [isSplitModalOpen, setIsSplitModalOpen] = useState(false);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);

  // Dummy current order data
  const orderItems = [
    { id: 1, name: "Paneer Butter Masala", qty: 2, price: 320, total: 640 },
    { id: 2, name: "Garlic Naan", qty: 4, price: 60, total: 240 },
    { id: 3, name: "Jeera Rice", qty: 1, price: 150, total: 150 },
    { id: 4, name: "Fresh Lime Soda", qty: 2, price: 80, total: 160 },
  ];

  const subtotal = orderItems.reduce((acc, item) => acc + item.total, 0);
  const tax = subtotal * 0.05; // 5% GST
  const discount = 0;
  const grandTotal = subtotal + tax - discount;

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Left Column: Order Items & Modifier Actions */}
      <div className="flex-1 flex flex-col gap-4">
        <Card className="flex-1 flex flex-col p-0 overflow-hidden">
          <div className="p-4 border-b border-border bg-surface-hover/30 shrink-0">
            <h2 className="font-semibold text-text">KOT Table #04</h2>
            <p className="text-xs text-text-muted">Order ID: #ORD-9823</p>
          </div>
          
          <div className="flex-1 overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Qty</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orderItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.qty}x</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell className="text-right">₹{item.price}</TableCell>
                    <TableCell className="text-right font-medium">₹{item.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Core Financial Modifiers */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 shrink-0">
          <Button variant="secondary" onClick={() => setIsSplitModalOpen(true)} className="flex flex-col sm:flex-row py-3 sm:py-2 h-auto sm:h-12 border-border border-dashed">
            <Split className="w-4 h-4 sm:mr-2 mb-1 sm:mb-0" />
            <span className="text-xs sm:text-sm">Split Bill</span>
          </Button>
          <Button variant="secondary" onClick={() => setIsDiscountModalOpen(true)} className="flex flex-col sm:flex-row py-3 sm:py-2 h-auto sm:h-12 border-border border-dashed">
            <Percent className="w-4 h-4 sm:mr-2 mb-1 sm:mb-0" />
            <span className="text-xs sm:text-sm">Discount</span>
          </Button>
          <Button variant="secondary" className="flex flex-col sm:flex-row py-3 sm:py-2 h-auto sm:h-12 border-border border-dashed">
            <Plus className="w-4 h-4 sm:mr-2 mb-1 sm:mb-0" />
            <span className="text-xs sm:text-sm">Custom Tax</span>
          </Button>
        </div>
      </div>

      {/* Right Column: Calculations & Payment Processing */}
      <div className="w-full lg:w-[380px] shrink-0 flex flex-col gap-4">
        <Card className="flex flex-col gap-4">
          <h3 className="font-semibold text-text uppercase tracking-wider text-xs">Payment Summary</h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-text-muted">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>GST (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-success">
              <span>Discount applied</span>
              <span>-₹{discount.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="border-t border-border border-dashed my-2"></div>
          
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-text">Total</span>
            <span className="text-2xl font-bold text-primary">₹{grandTotal.toFixed(2)}</span>
          </div>
        </Card>

        <Card className="flex flex-col gap-4 flex-1">
          <h3 className="font-semibold text-text uppercase tracking-wider text-xs">Payment Method</h3>
          
          <div className="grid grid-cols-3 gap-2">
            <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 border-primary bg-primary/5 text-primary transition-all">
              <Banknote className="w-6 h-6" />
              <span className="text-xs font-semibold">Cash</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-border hover:border-text bg-surface-hover text-text-muted hover:text-text transition-all">
              <CreditCard className="w-6 h-6" />
              <span className="text-xs font-medium">Card</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-border hover:border-text bg-surface-hover text-text-muted hover:text-text transition-all">
              <Smartphone className="w-6 h-6" />
              <span className="text-xs font-medium">UPI</span>
            </button>
          </div>
          
          <div className="mt-auto space-y-3 pt-4">
            <Button size="lg" className="w-full font-bold text-base shadow-lg shadow-primary/20">
              Process Payment
            </Button>
            <Button variant="secondary" className="w-full">
              Generate Invoice
            </Button>
          </div>
        </Card>
      </div>

      {/* Split Billing Modal */}
      <Modal isOpen={isSplitModalOpen} onClose={() => setIsSplitModalOpen(false)} title="Split Billing">
        <div className="space-y-4">
          <p className="text-sm text-text-muted">Choose how you want to split the bill of <strong className="text-text">₹{grandTotal.toFixed(2)}</strong></p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-all bg-surface-hover">
               <h4 className="font-medium text-text">Split Equally</h4>
               <p className="text-xs text-text-muted mt-1">Divide total into equal parts</p>
            </div>
            <div className="border border-border rounded-xl p-4 cursor-pointer hover:border-primary transition-all bg-surface-hover">
               <h4 className="font-medium text-text">Split by Item</h4>
               <p className="text-xs text-text-muted mt-1">Assign items to people</p>
            </div>
          </div>
          <Input type="number" label="Number of persons" placeholder="e.g. 3" min={2} />
          <Button className="w-full mt-4" onClick={() => setIsSplitModalOpen(false)}>Apply Split</Button>
        </div>
      </Modal>

      {/* Discount Modal */}
      <Modal isOpen={isDiscountModalOpen} onClose={() => setIsDiscountModalOpen(false)} title="Apply Discount">
         <div className="space-y-4">
            <Input type="text" label="Discount Reason / Code" placeholder="e.g. MANAGER_SPECIAL" />
            <div className="flex gap-4">
               <Input label="Percent (%)" type="number" placeholder="0" className="flex-1" />
               <Input label="Flat Amount (₹)" type="number" placeholder="0.00" className="flex-1" />
            </div>
            <Button className="w-full" onClick={() => setIsDiscountModalOpen(false)}>Apply to Bill</Button>
         </div>
      </Modal>

    </div>
  );
};
