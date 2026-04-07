"use client";

import React, { useState } from "react";
import { Card } from "../../../shared/components/ui/Card";
import { Button } from "../../../shared/components/ui/Button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../shared/components/ui/Table";
import { Input } from "../../../shared/components/ui/Input";
import { Modal } from "../../../shared/components/ui/Modal";
import { Search, Download, Undo2, Filter } from "lucide-react";

interface Invoice {
  id: string;
  date: string;
  amount: number;
  method: string;
  status: string;
}

export const InvoicesScreen = () => {
  const [isRefundOpen, setIsRefundOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // Dummy Past Invoices Data
  const invoices: Invoice[] = [
    { id: "INV-2023-001", date: "Today, 2:30 PM", amount: 1250, method: "UPI", status: "Paid" },
    { id: "INV-2023-002", date: "Today, 1:15 PM", amount: 840, method: "Cash", status: "Paid" },
    { id: "INV-2023-003", date: "Today, 12:40 PM", amount: 2100, method: "Card", status: "Refunded" },
    { id: "INV-2023-004", date: "Yesterday, 9:20 PM", amount: 450, method: "UPI", status: "Paid" },
    { id: "INV-2023-005", date: "Yesterday, 8:15 PM", amount: 3200, method: "Card", status: "Paid" },
  ];

  const handleRefundClick = (inv: Invoice) => {
    setSelectedInvoice(inv);
    setIsRefundOpen(true);
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <Input placeholder="Search invoice by ID or Date..." className="pl-9 bg-surface border-border modern-glass" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="secondary" className="flex-1 sm:flex-none">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </Button>
          <Button variant="secondary" className="flex-1 sm:flex-none">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
        </div>
      </div>

      {/* Invoices Table */}
      <Card className="flex-1 p-0 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.id}</TableCell>
                  <TableCell className="text-text-muted">{inv.date}</TableCell>
                  <TableCell>{inv.method}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      inv.status === "Paid" ? "bg-success/10 text-success border-success/20" : "bg-danger/10 text-danger border-danger/20"
                    }`}>
                      {inv.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-bold">₹{inv.amount}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleRefundClick(inv)}
                      disabled={inv.status === "Refunded"}
                      className="text-danger hover:bg-danger/10 hover:text-danger"
                    >
                      <Undo2 className="w-4 h-4 mr-1" /> Refund
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Refund Modal */}
      <Modal isOpen={isRefundOpen} onClose={() => setIsRefundOpen(false)} title="Process Refund">
        {selectedInvoice && (
          <div className="space-y-4 text-text">
            <div className="bg-danger/10 border border-danger/20 rounded-xl p-4 mb-4">
               <h4 className="font-semibold text-danger">Warning: Irreversible Action</h4>
               <p className="text-xs text-danger/80 mt-1">You are about to refund Invoice <strong>{selectedInvoice.id}</strong> worth <strong>₹{selectedInvoice.amount}</strong>.</p>
            </div>
            <Input label="Manager Passcode required" type="password" placeholder="••••" />
            <Input label="Reason for refund" placeholder="e.g. Customer unhappy" />
            <div className="flex gap-3 justify-end mt-4">
              <Button variant="ghost" onClick={() => setIsRefundOpen(false)}>Cancel</Button>
              <Button variant="danger">Confirm Refund</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
