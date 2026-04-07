"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { TablesScreen } from "../../modules/tables/components/TablesScreen";

export default function TablesPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-bg">
        <TablesScreen />
      </div>
    </Layout>
  );
}
