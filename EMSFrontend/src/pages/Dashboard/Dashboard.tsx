import { useEffect, useState } from "react";
import { getDashboard } from "../../api/encroachmentApi";
const Dashboard = () => {
  const [dashboard, setDashboard] = useState<any>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const result = await getDashboard();
      setDashboard(result.data);
    } catch (error) {
      console.error(error);
    }
  };
<div
  style={{
    background: "#eff6ff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  }}
>
  <h2>🏛️ Encroachment Management Dashboard</h2>

  <p>
    Monitor encroachment cases, releases, actions and revenue collection.
  </p>
</div>
  const cards = [
    {
      title: "Total Cases",
      value: dashboard?.totalEncroachments ?? 0,
      color: "#2563eb",
    },
    {
      title: "Pending Cases",
      value: dashboard?.pendingCases ?? 0,
      color: "#f59e0b",
    },
    {
      title: "Released Items",
      value: dashboard?.releasedItems ?? 0,
      color: "#16a34a",
    },
    {
      title: "Revenue",
      value: `₹${dashboard?.totalFineCollected ?? 0}`,
      color: "#9333ea",
    },
     {
      title: "Approved Cases",
      value: dashboard?.approvedCases ?? 0,
      

      color: "rgb(234, 222, 51)",
    },
     {
      title: "Closed Cases",
      value: `₹${dashboard?.closedCases ?? 0}`,
      color: "hsl(115, 81%, 56%)",
    },
     {
      title: "Released Cases",
      value: `₹${dashboard?.releasedCases ?? 0}`,
      color: "#f200ff",
    },
  ];<div
  style={{
    marginTop: "30px",
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  }}
>
  <h3>Quick Actions</h3>

  <div
    style={{
      display: "flex",
      gap: "15px",
      marginTop: "15px",
    }}
  >
    <button>➕ Register Encroachment</button>
    <button>📦 Add Seized Item</button>
    <button>📄 Release Request</button>
    <button>💰 Record Payment</button>
  </div>
</div>

  return (
    <>
      <h2>Dashboard Overview</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: card.color,
              color: "white",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h3>{card.title}</h3>
            <h1>{card.value}</h1>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;