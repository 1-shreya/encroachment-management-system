import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ScheduleIcon from "@mui/icons-material/Schedule";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import InventoryIcon from "@mui/icons-material/Inventory";
import DescriptionIcon from "@mui/icons-material/Description";
import PaymentsIcon from "@mui/icons-material/Payments";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import AssessmentIcon
from "@mui/icons-material/Assessment";
import PeopleIcon from "@mui/icons-material/People";

type Props = {
  children: ReactNode;
};

const MainLayout = ({ children }: Props) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      icon: <DashboardIcon />,
      path: "/",
    },
    {
      name: "Encroachments",
      icon: <DirectionsCarIcon />,
      path: "/encroachments",
    },
    {
      name: "Shifts",
      icon: <ScheduleIcon />,
      path: "/shifts",
    },
    {
      name: "Actions",
      icon: <FlashOnIcon />,
      path: "/actions",
    },
    {
      name: "Seized Items",
      icon: <InventoryIcon />,
      path: "/seized-items",
    },
    {
      name: "Release Requests",
      icon: <DescriptionIcon />,
      path: "/release-requests",
    },
    {
      name: "Payments",
      icon: <PaymentsIcon />,
      path: "/payments",
    },
    {
  name: "Approvals",
  icon: <FactCheckIcon />,
  path: "/approval",
},
{
  name: "Reports",
  icon: <AssessmentIcon />,
  path: "/reports",
},
{
  name: "Employees",
  icon: <PeopleIcon />,
  path: "/employees",
},
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "260px",
          backgroundColor: "#0f172a",
          color: "white",
          padding: "20px",
          boxShadow: "2px 0px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#ffffff",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          🏛️ EMS
        </h1>

        {menuItems.map((item) => (
          <div
            key={item.name}
            onClick={() => navigate(item.path)}
            style={{
              padding: "14px 16px",
              marginBottom: "12px",
              borderRadius: "10px",
              backgroundColor: "#334155",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor =
              "#475569")
            }
            onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor =
              "#334155")
            }
          >
            {item.icon}
            {item.name}
          </div>
        ))}
      </div>

      {/* Main Section */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            height: "70px",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #e5e7eb",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Center Title */}
          <h2
            style={{
              margin: 0,
              color: "#1e293b",
              fontWeight: "600",
            }}
          >
            🏛️ Encroachment Management System
          </h2>

          {/* Right Side */}
          <div
            style={{
              position: "absolute",
              right: "30px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
              fontSize: "18px",
            }}
          >
            🔔
            <span>👤 Admin</span>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          {children}
        </div>

        {/* Footer */}
        <div
          style={{
            height: "50px",
            backgroundColor: "#ffffff",
            borderTop: "1px solid #e5e7eb",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          © 2026 Encroachment Management System | Municipal Corporation
        </div>
      </div>
    </div>
  );
};

export default MainLayout;