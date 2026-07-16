import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getShifts } from "../../api/shiftApi";

const ShiftList = () => {
  const navigate = useNavigate();

  const [shifts, setShifts] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await getShifts();

      setShifts(result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h2>Shift List</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() =>
            navigate("/shifts/register")
          }
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Register Shift
        </button>
      </div>

      <table
        style={{
          width: "100%",
          background: "#fff",
          borderCollapse: "collapse",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <thead
          style={{
            backgroundColor: "#1e293b",
            color: "white",
          }}
        >
          <tr>
            <th>ID</th>
            <th>Shift No</th>
            <th>Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Zone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {shifts.length > 0 ? (
            shifts.map((item) => (
              <tr key={item.id}>
                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.id}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.shiftNo}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {new Date(
                    item.shiftDate
                  ).toLocaleDateString()}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.shiftStartTime}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.shiftEndTime}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.zoneId}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  {item.status}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      justifyContent:
                        "center",
                    }}
                  >
                    <button
                      style={{
                        backgroundColor:
                          "#2563eb",
                        color: "white",
                        border: "none",
                        padding:
                          "6px 12px",
                        borderRadius:
                          "5px",
                        cursor: "pointer",
                      }}
                    >
                      View
                    </button>

                    <button
                      style={{
                        backgroundColor:
                          "#16a34a",
                        color: "white",
                        border: "none",
                        padding:
                          "6px 12px",
                        borderRadius:
                          "5px",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={8}
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No Shifts Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
};

export default ShiftList;