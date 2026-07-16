import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEncroachment } from "../../api/encroachmentApi";



const EncroachmentRegistration = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    citizenName: "",
    shopName: "",
    mobileNumber: "",
    aadharNumber: "",
    address: "",
    seizureCount: 1,
  });

  const calculateFine = () => {
    if (formData.seizureCount === 1) return 500;
    if (formData.seizureCount === 2) return 1000;
    return 5000;
  };

  const handleSave = async () => {
    setMessage("");

    if (!formData.citizenName.trim()) {
      setMessage("Citizen Name is required");
      setMessageType("error");
      return;
    }

    if (!formData.mobileNumber.trim()) {
      setMessage("Mobile Number is required");
      setMessageType("error");
      return;
    }

    if (formData.mobileNumber.length !== 10) {
      setMessage("Mobile Number must be 10 digits");
      setMessageType("error");
      return;
    }

    if (!formData.aadharNumber.trim()) {
      setMessage("Aadhaar Number is required");
      setMessageType("error");
      return;
    }

    if (formData.aadharNumber.length !== 12) {
      setMessage("Aadhaar Number must be 12 digits");
      setMessageType("error");
      return;
    }

    if (!formData.shopName.trim()) {
      setMessage("Shop Name is required");
      setMessageType("error");
      return;
    }

    if (!formData.address.trim()) {
      setMessage("Address is required");
      setMessageType("error");
      return;
    }

    try {
      await createEncroachment(formData);

      setMessage("Encroachment registered successfully");
      setMessageType("success");

      setTimeout(() => {
        navigate("/encroachments");
      }, 1500);
    } catch (error) {
      console.error(error);

      setMessage("Registration failed");
      setMessageType("error");
    }
  };
  const inputStyle = {
    width: "90%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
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
      {
        message && (
          <div
            style={{
              backgroundColor:
                messageType === "success"
                  ? "#dcfce7"
                  : "#fee2e2",
              color:
                messageType === "success"
                  ? "#166534"
                  : "#991b1b",
              padding: "12px",
              borderRadius: "6px",
              marginBottom: "20px",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            {message}
          </div>
        )
      }
      <h2
        style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "30px",
        }}
      >
        Encroachment Registration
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
        <strong>Application Number:</strong> Auto Generated
        <br />
        <strong>Registration Date:</strong>{" "}
        {new Date().toLocaleDateString()}
      </div>

      {/* Citizen Information */}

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
          marginBottom: "20px",
        }}
      >
        <div>
          <label style={{ fontWeight: "600" }}>
            Citizen Name *
          </label>

          <input
            type="text"
            value={formData.citizenName}
            onChange={(e) =>
              setFormData({
                ...formData,
                citizenName: e.target.value.replace(/[^a-zA-Z\s]/g, ""),
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>
            Mobile Number *
          </label>



          <input
            type="text"
            maxLength={10}
            value={formData.mobileNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                mobileNumber: e.target.value.replace(/\D/g, ""),
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>
            Aadhar Number *
          </label>



          <input
            type="text"
            maxLength={12}
            value={formData.aadharNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                aadharNumber: e.target.value.replace(/\D/g, ""),
              })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>
            Shop Name *
          </label>

          <input
            type="text"
            value={formData.shopName}
            onChange={(e) =>
              setFormData({
                ...formData,
                shopName: e.target.value.replace(/[^a-zA-Z\s]/g, ""),
              })
            }
            style={inputStyle}
          />
        </div>
      </div>

      <div style={{ marginBottom: "30px" }}>
        <label style={{ fontWeight: "600" }}>
          Address *
        </label>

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

      {/* Violation Information */}

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginBottom: "20px",
          color: "#1e293b",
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
          <label style={{ fontWeight: "600" }}>
            Seizure Count *
          </label>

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
          <label style={{ fontWeight: "600" }}>
            Estimated Fine
          </label>

          <input
            type="text"
            readOnly
            value={`₹ ${calculateFine()}`}
            style={{
              ...inputStyle,
              backgroundColor: "#f8fafc",
            }}
          />
        </div>
      </div>

      {/* Buttons */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        <button
          onClick={handleSave}
          style={{
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          💾 Save Record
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
            fontWeight: "600",
          }}
        >
          ↩ Back to List
        </button>
      </div>
    </div>
  );
};

export default EncroachmentRegistration;