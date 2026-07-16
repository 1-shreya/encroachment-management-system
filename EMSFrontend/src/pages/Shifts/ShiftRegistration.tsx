import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createShift } from "../../api/shiftApi";

const ShiftRegistration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    shiftNo: "",
    shiftDate: "",
    shiftStartTime: "",
    shiftEndTime: "",
    zoneId: "",
    remarks: "",
    status: "Active",
  });

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
  };
  const handleSave = async () => {
    try {
      if (!formData.shiftNo.trim()) {
        alert("Shift No is required");
        return;
      }

      if (!formData.shiftDate) {
        alert("Shift Date is required");
        return;
      }

      await createShift({
        shiftNo: formData.shiftNo,
        shiftDate: formData.shiftDate,
        shiftStartTime: formData.shiftStartTime,
        shiftEndTime: formData.shiftEndTime,
        zoneId: Number(formData.zoneId),
        remarks: formData.remarks,
        officerIds: [],
        vehicleIds: [],
      });

      alert("Shift Created Successfully");

      navigate("/shifts");
    } catch (error) {
      console.error(error);
      alert("Failed to create shift");
    }
  };
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "30px",
        }}
      >
        Shift Registration
      </h2>

      <div
        style={{
          background: "#eff6ff",
          borderLeft: "5px solid #2563eb",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "25px",
        }}
      >
        <strong>Shift Number:</strong> Auto Generated
        <br />
        <strong>Created Date:</strong>{" "}
        {new Date().toLocaleDateString()}
      </div>

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        Shift Information
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div>
          <label>Shift No *</label>
          <input
            type="text"
            value={formData.shiftNo}
            onChange={(e) =>
              setFormData({
                ...formData,
                shiftNo: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Shift Date *</label>
          <input
            type="date"
            value={formData.shiftDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                shiftDate: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Start Time *</label>
          <input
            type="time"
            value={formData.shiftStartTime}
            onChange={(e) =>
              setFormData({
                ...formData,
                shiftStartTime: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>End Time *</label>
          <input
            type="time"
            value={formData.shiftEndTime}
            onChange={(e) =>
              setFormData({
                ...formData,
                shiftEndTime: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Zone *</label>
          <input
            type="number"
            value={formData.zoneId}
            onChange={(e) =>
              setFormData({
                ...formData,
                zoneId: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Status *</label>
          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value,
              })
            }
            style={inputStyle}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>Remarks</label>

        <textarea
          value={formData.remarks}
          onChange={(e) =>
            setFormData({
              ...formData,
              remarks: e.target.value,
            })
          }
          style={{
            width: "100%",
            minHeight: "100px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        <button
          style={{
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          💾 Save Shift
        </button>

        <button
          onClick={() => navigate("/")}
          style={{
            backgroundColor: "#64748b",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          ↩ Back
        </button>
      </div>
    </div>
  );
};

export default ShiftRegistration;