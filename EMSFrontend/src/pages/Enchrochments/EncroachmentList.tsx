import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getEncroachments,
  deleteEncroachment,
  searchEncroachments,
} from "../../api/encroachmentApi";

const EncroachmentList = () => {
  const [encroachments, setEncroachments] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await getEncroachments();
      setEncroachments(result.data);
    } catch (error) {
      console.error(error);
      alert("Error while loading data");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) return;

    try {
      await deleteEncroachment(id);

      alert("Record deleted successfully");

      loadData();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <>
      <h2>Encroachment List</h2>

      <h3>Total Records: {encroachments.length}</h3>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() =>
            navigate("/encroachments/register")
          }
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          + Register Encroachment
        </button>
      </div>

      <input
        type="text"
        placeholder="Search Citizen Name..."
        value={searchText}
        onChange={async (e) => {
          const value = e.target.value;

          setSearchText(value);

          if (value.trim() === "") {
            loadData();
            return;
          }

          try {
            const result =
              await searchEncroachments(value);

            setEncroachments(result.data);
          } catch (error) {
            console.error(error);
          }
        }}
        style={{
          padding: "10px",
          width: "350px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <table
        style={{
          width: "100%",
          background: "#fff",
          borderCollapse: "collapse",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <thead
          style={{
            backgroundColor: "#1e293b",
            color: "white",
          }}
        >
          <tr>
            <th style={{ padding: "12px" }}>ID</th>
            <th style={{ padding: "12px" }}>
              Citizen Name
            </th>
            <th style={{ padding: "12px" }}>
              Shop Name
            </th>
            <th style={{ padding: "12px" }}>
              Mobile
            </th>
            <th style={{ padding: "12px" }}>
              Aadhar
            </th>
            <th style={{ padding: "12px" }}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {encroachments.length > 0 ? (
            encroachments.map((item) => (
              <tr key={item.id}>
                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.id}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.citizenName}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.shopName}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.mobileNumber}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.aadharNumber}
                </td>

                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() =>
                        navigate(
                          `/encroachments/details/${item.id}`
                        )
                      }
                      style={{
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      View
                    </button>

                    <button
                      onClick={() =>
                        navigate(
                          `/encroachments/update/${item.id}`
                        )
                      }
                      style={{
                        backgroundColor: "#16a34a",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      style={{
                        backgroundColor: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={6}
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
};

export default EncroachmentList;