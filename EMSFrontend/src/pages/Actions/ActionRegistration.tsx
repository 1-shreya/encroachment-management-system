import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEncroachmentById } from "../../api/encroachmentApi";

const ActionRegistration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    encroachmentId: "",
    shiftId: "",
    actionDate: "",
    actionTaken: "",
    remarks: "",
    status: "",

  });
  const [encroachmentData, setEncroachmentData] =
    useState<any>(null);
  

  const loadEncroachment = async (
    id: string
  ) => {
    if (!id) return;

    try {
      const data =
        await getEncroachmentById(
          Number(id)
        );

      console.log(
        "Encroachment Data:",
        data
      );

      setEncroachmentData(data.data);
    }
    catch (error) {
      console.error(
        "Load Error:",
        error
      );

      setEncroachmentData(null);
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
        Encroachment Action Registration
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
        <strong>Action Number:</strong> Auto Generated
        <br />
        <strong>Action Date:</strong>{" "}
        {new Date().toLocaleDateString()}
      </div>

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        Action Information
      </h3>

    
      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginBottom: "20px",
          color: "#1e293b",
        }}
      >
        Citizen Information
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div>
          <label>Citizen Name</label>
          <input
            type="text"
            value={encroachmentData?.citizenName || ""}
            readOnly
            style={{
              ...inputStyle,
              backgroundColor: "#f8fafc",
            }}
          />
        </div>

        <div>
          <label>Mobile Number</label>
          <input
            type="text"
            value={encroachmentData?.mobileNumber || ""}
            readOnly
            style={{
              ...inputStyle,
              backgroundColor: "#f8fafc",
            }}
          />
        </div>

        <div>
          <label>Aadhar Number</label>
          <input
            type="text"
            value={encroachmentData?.aadharNumber || ""}
            readOnly
            style={{
              ...inputStyle,
              backgroundColor: "#f8fafc",
            }}
          />
        </div>

        <div>
          <label>Shop Name</label>
          <input
            type="text"
            value={encroachmentData?.shopName || ""}
            readOnly
            style={{
              ...inputStyle,
              backgroundColor: "#f8fafc",
            }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "25px" }}>
        <label>Address</label>

        <textarea

          value={encroachmentData?.address || ""}
          readOnly
          style={{
            width: "100%",
            minHeight: "80px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            backgroundColor: "#f8fafc",
          }}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div>
          <label>Encroachment ID *</label>
          <input
            type="number"
            value={formData.encroachmentId}
            onChange={(e) => {
              const id = e.target.value;

              setFormData({
                ...formData,
                encroachmentId: id,
              });

              loadEncroachment(id);
            }}
          />
        </div>

        <div>
          <label>Shift ID *</label>
          <input
            type="number"
            value={formData.shiftId}
            onChange={(e) =>
              setFormData({
                ...formData,
                shiftId: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Action Date *</label>
          <input
            type="date"
            value={formData.actionDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                actionDate: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Action Taken *</label>
          <select
            value={formData.actionTaken}
            onChange={(e) =>
              setFormData({
                ...formData,
                actionTaken: e.target.value,
              })
            }
            style={inputStyle}
          >
            <option value="">Select Action</option>
            <option value="Warning Issued">
              Warning Issued
            </option>
            <option value="Notice Served">
              Notice Served
            </option>
            <option value="Seizure Done">
              Seizure Done
            </option>
            <option value="Removal Done">
              Removal Done
            </option>
            <option value="Case Closed">
              Case Closed
            </option>
          </select>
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
            <option value="">Select Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Closed">Closed</option>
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

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginTop: "30px",
          marginBottom: "20px",
        }}
      >
        Seized Items
      </h3>

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <button
          type="button"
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
          + Add Item
        </button>
      </div>

      <div
        style={{
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          padding: "15px",
          marginBottom: "15px",
          backgroundColor: "#f8fafc",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div>
            <label>Item Name *</label>
            <input
              type="text"
              style={inputStyle}
            />
          </div>

          <div>
            <label>Upload Image</label>
            <input
              type="file"
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginTop: "15px" }}>
          <label>Item Remarks</label>

          <textarea
            style={{
              width: "100%",
              minHeight: "80px",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
          />
        </div>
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
          💾 Save Action
        </button>

        <button
          onClick={() => navigate("/encroachments")}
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

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #d1d5db",
};

export default ActionRegistration;