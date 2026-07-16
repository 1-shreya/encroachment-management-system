import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEncroachmentById } from "../../api/encroachmentApi";

const EncroachmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [record, setRecord] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await getEncroachmentById(Number(id));

      setRecord(result.data);
    } catch (error) {
      console.error(error);
      alert("Error loading record");
    }
  };

  if (!record) {
    return <h3>Loading...</h3>;
  }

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
        Encroachment Details
      </h2>

      {/* Application Information */}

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
        {record.applicationNumber}
        <br />

        <strong>Status:</strong> {record.status}
      </div>

      {/* Citizen Information */}

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
        }}
      >
        Citizen Information
      </h3>

      <p>
        <strong>Citizen Name:</strong>{" "}
        {record.citizenName}
      </p>

      <p>
        <strong>Mobile Number:</strong>{" "}
        {record.mobileNumber}
      </p>

      <p>
        <strong>Aadhar Number:</strong>{" "}
        {record.aadharNumber}
      </p>

      <p>
        <strong>Address:</strong>{" "}
        {record.address}
      </p>

      {/* Shop Information */}

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginTop: "25px",
        }}
      >
        Shop Information
      </h3>

      <p>
        <strong>Shop Name:</strong>{" "}
        {record.shopName}
      </p>

      {/* Violation Information */}

      <h3
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
          marginTop: "25px",
        }}
      >
        Violation Information
      </h3>

      <p>
        <strong>Seizure Count:</strong>{" "}
        {record.seizureCount}
      </p>

      <p>
        <strong>Fine Amount:</strong> ₹
        {record.fineAmount}
      </p>

      {/* Buttons */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        <button
          onClick={() =>
            navigate(`/encroachments/update/${record.id}`)
          }
          style={{
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          ✏ Edit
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
          }}
        >
          ↩ Back
        </button>
      </div>
    </div>
  );
};

export default EncroachmentDetails;