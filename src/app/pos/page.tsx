"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { PosScreen } from "../../modules/pos/components/PosScreen";

export default function PosPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full overflow-hidden">
        <PosScreen />
      </div>
    </Layout>
  );
}
