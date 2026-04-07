"use client";

import { Layout } from "../../shared/components/layout/Layout";
import { CmsScreen } from "../../modules/cms/components/CmsScreen";

export default function CmsPage() {
  return (
    <Layout>
      <div className="flex flex-col h-full bg-bg">
        <CmsScreen />
      </div>
    </Layout>
  );
}
