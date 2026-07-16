
import { useEffect, useState } from "react";
import {
    createEmployee,
    getEmployees
} from "../../api/employeeApi";

const EmployeeRegistration = () => {
    const [formData, setFormData] = useState({
        employeeCode: "",
        employeeName: "",
        mobileNo: "",
        designation: "",
        department: "",
    });
    const [employees, setEmployees] =
        useState<any[]>([]);
    useEffect(() => {
        loadEmployees();
    }, []);
    //     if (!formData.employeeCode) {
    //   alert("Enter Employee Code");
    //   return;
    // }

    // if (!formData.employeeName) {
    //   alert("Enter Employee Name");
    //   return;
    // }

    // if (formData.mobileNo.length !== 10) {
    //   alert(
    //     "Mobile Number must be 10 digits"
    //   );
    //   return;
    // }

    // if (!formData.designation) {
    //   alert("Enter Designation");
    //   return;
    // }

    // if (!formData.department) {
    //   alert("Enter Department");
    //   return;
    // }
    const loadEmployees = async () => {
        try {
            const data =
                await getEmployees();

            setEmployees(data);
        }
        catch (error) {
            console.error(error);
        }
    };
    const handleSave = async () => {
        try {
            await createEmployee(formData);

            alert("Employee Saved Successfully");
            await loadEmployees();
            setFormData({
                employeeCode: "",
                employeeName: "",
                mobileNo: "",
                designation: "",
                department: "",
            });
        } catch (error) {
            console.error(error);
            alert("Save Failed");
        }
    };

    const inputStyle = {
        width: "100%",
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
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
                    color: "#1e40af",
                    marginBottom: "10px",
                }}
            >
                👨‍💼 Employee Registration
            </h2>

            <p
                style={{
                    textAlign: "center",
                    color: "#64748b",
                    marginBottom: "25px",
                }}
            >
                Register Employees for EMS Shift Assignment
            </p>
            <div
                style={{
                    background: "#eff6ff",
                    borderLeft:
                        "5px solid #2563eb",
                    padding: "15px",
                    borderRadius: "8px",
                    marginBottom: "25px",
                }}
            >
                <strong>
                    Employee Details
                </strong>
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                }}
            >

                <div>
                    <label>Employee Code</label>
                    <input
                        type="text"
                        value={formData.employeeCode}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                employeeCode: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label>Employee Name</label>
                    <input
                        type="text"
                        value={formData.employeeName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                employeeName: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label>Mobile Number</label>
                    <input
                        type="text"
                        value={formData.mobileNo}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                mobileNo: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label>Designation</label>
                    <input
                        type="text"
                        value={formData.designation}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                designation: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label>Department</label>
                    <input
                        type="text"
                        value={formData.department}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                department: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>
            </div>

            <div
                style={{
                    marginTop: "25px",
                    textAlign: "center",
                }}
            >
                <button
                    onClick={handleSave}
                    style={{
                        background:
                            "linear-gradient(135deg,#16a34a,#22c55e)",
                        color: "white",
                        border: "none",
                        padding: "12px 30px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "15px",
                    }}
                >
                    Save Employee
                </button>

                <h3
                    style={{
                        marginTop: "30px",
                        color: "#1e293b",
                    }}
                >
                    Employee List
                </h3>

                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        marginTop: "15px",
                    }}
                >
                    <thead>
                        <tr>
                            <th style={headerStyle}>Code</th>
                            <th style={headerStyle}>Name</th>
                            <th style={headerStyle}>Mobile</th>
                            <th style={headerStyle}>Designation</th>
                            <th style={headerStyle}>Department</th>
                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((item) => (
                            <tr key={item.id}>
                                <td style={cellStyle}>
                                    {item.employeeCode}
                                </td>

                                <td style={cellStyle}>
                                    {item.employeeName}
                                </td>

                                <td style={cellStyle}>
                                    {item.mobileNo}
                                </td>

                                <td style={cellStyle}>
                                    {item.designation}
                                </td>

                                <td style={cellStyle}>
                                    {item.department}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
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
export default EmployeeRegistration;