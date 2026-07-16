import { useEffect, useState } from "react";
import { getDashboardReport } from "../../api/reportsApi";

const ReportsDashboard = () => {
  const [report, setReport] =
    useState<any>(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const data =
        await getDashboardReport();

      setReport(data);
    }
    catch (error) {
      console.error(error);
    }
  };

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
    textAlign: "center" as const,
  };

  return (
    <div>
      <h2>
        Reports Dashboard
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(5,1fr)",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>
            {report?.totalEncroachments ?? 0}
          </h3>
          <p>Total Cases</p>
        </div>

        <div style={cardStyle}>
          <h3>
            {report?.approvedCases ?? 0}
          </h3>
          <p>Approved</p>
        </div>

        <div style={cardStyle}>
          <h3>
            {report?.rejectedCases ?? 0}
          </h3>
          <p>Rejected</p>
        </div>

        <div style={cardStyle}>
          <h3>
            {report?.pendingCases ?? 0}
          </h3>
          <p>Pending</p>
        </div>

        <div style={cardStyle}>
          <h3>
            ₹
            {report?.totalFineCollected ?? 0}
          </h3>
          <p>Fine Collected</p>
        </div>
      </div>
    </div>
  );
};

export default ReportsDashboard;