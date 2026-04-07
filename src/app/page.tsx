import { Layout } from "../shared/components/layout/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text transition-colors">Dashboard</h1>
          <p className="text-text-muted text-sm mt-1 transition-colors">Welcome back to Adruva RESTO control center</p>
        </div>
        
        {/* Placeholder KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Today's Revenue", value: "₹45,231" },
            { title: "Total Orders", value: "142" },
            { title: "Dine-In", value: "89" },
            { title: "Online Orders", value: "53" },
          ].map((kpi, idx) => (
            <div
              key={idx}
              className="bg-surface p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-border transition-colors duration-300 modern-glass modern-rounded"
            >
              <h3 className="text-text-muted text-sm font-medium transition-colors">{kpi.title}</h3>
              <p className="text-2xl font-bold text-text mt-2 transition-colors">{kpi.value}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
