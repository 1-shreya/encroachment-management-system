import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEncroachmentById,
  updateEncroachment,
} from "../../api/encroachmentApi";

const EncroachmentUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: 0,
    applicationNumber: "",
    citizenName: "",
    shopName: "",
    mobileNumber: "",
    aadharNumber: "",
    address: "",
    seizureCount: 1,
    fineAmount: 0,
    status: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await getEncroachmentById(Number(id));

      setFormData(result.data);
    } catch (error) {
      console.error(error);
      alert("Error loading record");
    }
  };

  const calculateFine = () => {
    if (formData.seizureCount === 1) return 500;
    if (formData.seizureCount === 2) return 1000;
    return 5000;
  };

  const handleUpdate = async () => {
    try {
      await updateEncroachment(formData.id, {
        ...formData,
        fineAmount: calculateFine(),
      });

      alert("Record updated successfully");

      navigate("/encroachments");
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "25px",
        }}
      >
        Encroachment Update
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
        <strong>Application Number:</strong>{" "}
        {formData.applicationNumber || "Auto Generated"}
      </div>

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
        }}
      >
        Citizen Information
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <label>Citizen Name *</label>
          <input
            value={formData.citizenName}
            onChange={(e) =>
              setFormData({
                ...formData,
                citizenName: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Mobile Number *</label>
          <input
            value={formData.mobileNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                mobileNumber: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Aadhar Number *</label>
          <input
            value={formData.aadharNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                aadharNumber: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Shop Name *</label>
          <input
            value={formData.shopName}
            onChange={(e) =>
              setFormData({
                ...formData,
                shopName: e.target.value,
              })
            }
            style={inputStyle}
          />
        </div>
      </div>

      <div style={{ marginBottom: "25px" }}>
        <label>Address *</label>

        <textarea
          value={formData.address}
          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value,
            })
          }
          style={{
            width: "100%",
            minHeight: "80px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
          }}
        />
      </div>
      <select
        value={formData.status}
        onChange={(e) =>
          setFormData({
            ...formData,
            status: e.target.value,
          })
        }
      >
        <option>Pending</option>
        <option>Approved</option>
        <option>Released</option>
        <option>Closed</option>
      </select>
      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
        }}
      >
        Violation Information
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div>
          <label>Seizure Count *</label>

          <input
            type="number"
            value={formData.seizureCount}
            onChange={(e) =>
              setFormData({
                ...formData,
                seizureCount: Number(e.target.value),
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label>Estimated Fine</label>

          <input
            value={`₹ ${calculateFine()}`}
            readOnly
            style={{
              ...inputStyle,
              background: "#f8fafc",
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <button
          onClick={handleUpdate}
          style={{
            backgroundColor: "#f59e0b",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
            width: "180px",
          }}
        >
          ✏ Update Record
        </button>

        <button
          onClick={() =>
            navigate("/encroachments")
          }
          style={{
            backgroundColor: "#64748b",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
            width: "180px",
          }}
        >
          ↩ Back to List
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "90%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #d1d5db",
};

export default EncroachmentUpdate;