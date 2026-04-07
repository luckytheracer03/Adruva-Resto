"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { KitchenScreen } from "../../modules/kitchen/components/KitchenScreen";

export default function KitchenPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full space-y-4">
        <div className="shrink-0 flex items-end justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-text transition-colors">Kitchen Display System</h1>
            <p className="text-text-muted text-sm mt-1 transition-colors">Manage and update active order statuses</p>
          </div>
        </div>
        <div className="flex-1 overflow-hidden h-full">
          <KitchenScreen />
        </div>
      </div>
    </Layout>
  );
}
