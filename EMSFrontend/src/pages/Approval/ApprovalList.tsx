import { useEffect, useState } from "react";
import { getApprovals, updateApproval } from "../../api/approvalApi";



const ApprovalList = () => {
  const [approvals, setApprovals] =
    useState<any[]>([]);

  useEffect(() => {
    loadApprovals();
  }, []);

  const loadApprovals = async () => {
    try {
      const data =
        await getApprovals();

      setApprovals(data);
    }
    catch (error) {
      console.error(error);
    }
  };
  const handleApprove = async (
    id: number
  ) => {
    try {
      await updateApproval(id, {
        status: "Approved",
        rejectReason: ""
      });

      await loadApprovals();

      alert(
        "Approved Successfully"
      );
    }
    catch (error) {
      console.error(error);
      alert("Approval Failed");
    }
  };
  const handleReject = async (
    id: number
  ) => {
    try {
      const reason =
        prompt(
          "Enter Reject Reason"
        );

      if (!reason)
        return;

      await updateApproval(id, {
        status: "Rejected",
        rejectReason: reason
      });

      await loadApprovals();

      alert(
        "Rejected Successfully"
      );
    }
    catch (error) {
      console.error(error);
      alert("Reject Failed");
    }
  };
  return (
    <div
      style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow:
          "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "30px",
        }}
      >
        Approval Management
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={headerStyle}>
              Encroachment ID
            </th>

            <th style={headerStyle}>
              Status
            </th>

            <th style={headerStyle}>
              Action Date
            </th>

            <th style={headerStyle}>
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {approvals.map((item) => (
            <tr key={item.id}>
              <td style={cellStyle}>
                {item.encroachmentId}
              </td>

              <td style={cellStyle}>
                {item.status}
              </td>

              <td style={cellStyle}>
                {new Date(
                  item.actionDate
                ).toLocaleDateString()}
              </td>

              <td style={cellStyle}>
                {item.status === "Approved" ? (
                  <span
                    style={{
                      color: "green",
                      fontWeight: "bold",
                    }}
                  >
                    Approved
                  </span>
                ) : item.status === "Rejected" ? (
                  <span
                    style={{
                      color: "red",
                      fontWeight: "bold",
                    }}
                  >
                    Rejected
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() =>
                        handleApprove(item.id)
                      }
                      style={{
                        backgroundColor: "#16a34a",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        marginRight: "5px",
                      }}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleReject(item.id)
                      }
                      style={{
                        backgroundColor: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const headerStyle = {
  border: "1px solid #ddd",
  padding: "12px",
  backgroundColor: "#f1f5f9",
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: "12px",
};

export default ApprovalList;