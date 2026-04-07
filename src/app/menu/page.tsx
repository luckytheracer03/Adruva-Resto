"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { MenuScreen } from "../../modules/menu/components/MenuScreen";

export default function MenuPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-bg">
        <MenuScreen />
      </div>
    </Layout>
  );
}
