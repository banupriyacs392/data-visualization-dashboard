import { useState } from "react";

const monthlyData = [
  { month: "Jan", revenue: 4000, profit: 2400, units: 240 },
  { month: "Feb", revenue: 3000, profit: 1398, units: 210 },
  { month: "Mar", revenue: 6000, profit: 3800, units: 380 },
  { month: "Apr", revenue: 8000, profit: 4908, units: 490 },
  { month: "May", revenue: 5000, profit: 2800, units: 280 },
  { month: "Jun", revenue: 9000, profit: 5800, units: 580 },
  { month: "Jul", revenue: 7000, profit: 4300, units: 430 },
  { month: "Aug", revenue: 11000, profit: 7000, units: 700 },
  { month: "Sep", revenue: 8500, profit: 5200, units: 520 },
  { month: "Oct", revenue: 10000, profit: 6500, units: 650 },
  { month: "Nov", revenue: 12000, profit: 8000, units: 800 },
  { month: "Dec", revenue: 15000, profit: 10000, units: 1000 },
];

const categoryData = [
  { name: "Electronics", value: 35, color: "#3b82f6" },
  { name: "Clothing", value: 25, color: "#10b981" },
  { name: "Food", value: 20, color: "#f59e0b" },
  { name: "Sports", value: 20, color: "#ef4444" },
];

function BarChart({ data, metric }) {
  const max = Math.max(...data.map((d) => d[metric]));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "200px", padding: "10px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
          <div
            style={{
              width: "100%",
              height: `${(d[metric] / max) * 180}px`,
              backgroundColor: "#3b82f6",
              borderRadius: "4px 4px 0 0",
              transition: "height 0.5s ease",
            }}
          />
          <span style={{ fontSize: "10px", marginTop: "4px", color: "#6b7280" }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let cumulative = 0;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <svg width="200" height="200" viewBox="0 0 200 200">
        {data.map((d, i) => {
          const strokeDasharray = (d.value / total) * circumference;
          const strokeDashoffset = circumference - cumulative * (circumference / total);
          cumulative += d.value;
          return (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth="30"
              strokeDasharray={`${strokeDasharray} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 100 100)"
            />
          );
        })}
        <text x="100" y="105" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1f2937">
          {total}%
        </text>
      </svg>
      <div>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: d.color }} />
            <span style={{ fontSize: "14px", color: "#4b5563" }}>{d.name} - {d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [metric, setMetric] = useState("revenue");

  const totalRevenue = monthlyData.reduce((sum, d) => sum + d.revenue, 0);
  const totalProfit = monthlyData.reduce((sum, d) => sum + d.profit, 0);
  const totalUnits = monthlyData.reduce((sum, d) => sum + d.units, 0);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#f9fafb", minHeight: "100vh", padding: "24px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#111827", marginBottom: "24px" }}>
        Sales Analytics Dashboard
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {[
          { label: "Total Revenue", value: `Rs. ${totalRevenue.toLocaleString()}`, color: "#3b82f6" },
          { label: "Total Profit", value: `Rs. ${totalProfit.toLocaleString()}`, color: "#10b981" },
          { label: "Units Sold", value: totalUnits.toLocaleString(), color: "#f59e0b" },
        ].map((card, i) => (
          <div key={i} style={{ backgroundColor: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${card.color}` }}>
            <p style={{ color: "#6b7280", fontSize: "14px", margin: "0 0 8px" }}>{card.label}</p>
            <p style={{ color: "#111827", fontSize: "22px", fontWeight: "bold", margin: 0 }}>{card.value}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "600", color: "#111827", margin: 0 }}>Monthly Performance</h2>
            <select value={metric} onChange={(e) => setMetric(e.target.value)} style={{ padding: "4px 8px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "13px" }}>
              <option value="revenue">Revenue</option>
              <option value="profit">Profit</option>
              <option value="units">Units</option>
            </select>
          </div>
          <BarChart data={monthlyData} metric={metric} />
        </div>

        <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "16px", fontWeight: "600", color: "#111827", marginBottom: "16px" }}>Category Breakdown</h2>
          <DonutChart data={categoryData} />
        </div>
      </div>
    </div>
  );
}
