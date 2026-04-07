"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { OnlineOrdersScreen } from "../../modules/online-orders/components/OnlineOrdersScreen";

export default function OnlineOrdersPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-bg">
        <OnlineOrdersScreen />
      </div>
    </Layout>
  );
}
