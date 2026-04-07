"use client";

import React, { useState } from "react";
import { Layout } from "../../shared/components/layout/Layout";
import { BillingScreen } from "../../modules/billing/components/BillingScreen";
import { InvoicesScreen } from "../../modules/billing/components/InvoicesScreen";

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<"current" | "invoices">("current");

  return (
    <Layout>
      <div className="flex flex-col h-full space-y-4">
        {/* Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-text transition-colors">Billing</h1>
            <p className="text-text-muted text-sm mt-1 transition-colors">Process payments and manage invoices</p>
          </div>
          
          <div className="flex p-1.5 rounded-xl w-fit modern-glass modern-rounded bg-surface-hover border border-border/50 shadow-inner">
            <button
              onClick={() => setActiveTab("current")}
              className={`px-5 md:px-8 py-2.5 rounded-lg text-sm md:text-base font-bold transition-all ${
                activeTab === "current"
                  ? "bg-primary text-white shadow-md scale-100"
                  : "text-text/70 hover:text-text hover:bg-surface scale-95"
              }`}
            >
              Current Billing
            </button>
            <button
              onClick={() => setActiveTab("invoices")}
              className={`px-5 md:px-8 py-2.5 rounded-lg text-sm md:text-base font-bold transition-all ${
                activeTab === "invoices"
                  ? "bg-primary text-white shadow-md scale-100"
                  : "text-text/70 hover:text-text hover:bg-surface scale-95"
              }`}
            >
              Past Invoices
            </button>
          </div>
        </div>

        {/* Tab Content Placeholder */}
        <div className="flex-1 h-full min-h-[500px]">
          {activeTab === "current" ? <BillingScreen /> : <InvoicesScreen />}
        </div>
      </div>
    </Layout>
  );
}
