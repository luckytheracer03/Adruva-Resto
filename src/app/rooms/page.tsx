"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { RoomsScreen } from "../../modules/rooms/components/RoomsScreen";

export default function RoomsPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-bg">
        <RoomsScreen />
      </div>
    </Layout>
  );
}
