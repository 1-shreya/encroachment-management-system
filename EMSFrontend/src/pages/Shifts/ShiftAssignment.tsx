import { useEffect, useState } from "react";
import { getShifts } from "../../api/shiftApi";
import {
    createShiftAssignment,
    getShiftAssignments
} from "../../api/shiftAssignmentApi";
import { getEmployees } from "../../api/employeeApi";

const ShiftAssignment = () => {
    const [shifts, setShifts] = useState<any[]>([]);
    const [assignments, setAssignments] = useState<any[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);

    const [formData, setFormData] = useState<{
        shiftId: string;
        officerIds: number[];
        vehicleIds: number[];
        route: string;
    }>({
        shiftId: "",
        officerIds: [],
        vehicleIds: [],
        route: "",
    });
    useEffect(() => {
        loadShifts();
        loadAssignments();
        loadEmployees();
    }, []);

    const loadShifts = async () => {
        try {
            const data = await getShifts();
            setShifts(data);
        } catch (error) {
            console.error(error);
        }
    };
    const loadAssignments = async () => {
        try {
            const data =
                await getShiftAssignments();

            setAssignments(data);
        } catch (error) {
            console.error(error);
        }
    };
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
    const handleAssign = async () => {
        try {
            if (!formData.shiftId) {
                alert("Please select shift");
                return;
            }

            await createShiftAssignment({
                shiftId: Number(formData.shiftId),
                route: formData.route,
                officerIds: formData.officerIds
            });

            alert("Shift Assigned Successfully");

            await loadAssignments();

        } catch (error) {
            console.error(error);
            alert("Assignment Failed");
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
                Shift Assignment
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
                <strong>Assignment Date:</strong>{" "}
                {new Date().toLocaleDateString()}
            </div>

            <h3
                style={{
                    borderBottom: "2px solid #2563eb",
                    paddingBottom: "8px",
                    marginBottom: "20px",
                    color: "#1e293b",
                }}
            >
                Assignment Details
            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                }}
            >
                <div>
                    <label style={{ fontWeight: "600" }}>
                        Shift *
                    </label>

                    <select
                        value={formData.shiftId}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                shiftId: e.target.value,
                            })
                        }
                        style={inputStyle}
                    >
                        <option value="">
                            Select Shift
                        </option>

                        {shifts.map((shift) => (
                            <option
                                key={shift.id}
                                value={shift.id}
                            >
                                {shift.shiftNo}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ fontWeight: "600" }}>
                        Route / Zone *
                    </label>

                    <input
                        type="text"
                        value={formData.route}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                route: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />
                </div>
            </div>

            <div style={{ marginTop: "25px" }}>
                <label
                    style={{
                        fontWeight: "600",
                    }}
                >
                    Select Employee(s)
                </label>

                <select
                    multiple
                    onChange={(e) => {
                        const selectedIds = Array.from(
                            e.target.selectedOptions,
                            option => Number(option.value)
                        );

                        setFormData({
                            ...formData,
                            officerIds: selectedIds
                        });
                    }}
                    style={{
                        ...inputStyle,
                        height: "120px",
                    }}
                >
                    {employees.map((employee) => (
                        <option
                            key={employee.id}
                            value={employee.id}
                        >
                            {employee.employeeName}
                        </option>
                    ))}
                </select>
            </div>




            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "15px",
                    marginTop: "30px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "15px",
                        marginTop: "30px",
                    }}
                >
                    <button
                        onClick={handleAssign}
                        style={{
                            backgroundColor: "#16a34a",
                            color: "white",
                            border: "none",
                            padding: "10px 25px",
                            borderRadius: "6px",
                            cursor: "pointer",
                        }}
                    >
                        Assign Shift & Send SMS
                    </button>

                    <button
                        style={{
                            backgroundColor: "#2563eb",
                            color: "white",
                            border: "none",
                            padding: "10px 25px",
                            borderRadius: "6px",
                            cursor: "pointer",
                        }}
                    >
                        Add New Shift
                    </button>
                </div>

            </div>
            <div
                style={{
                    marginTop: "30px",
                }}
            >
                <h3>Today's Shift Assignments</h3>

                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        marginTop: "15px",
                    }}
                >
                    <thead>
                        <tr
                            style={{
                                backgroundColor: "#f1f5f9",
                            }}
                        >
                            <th style={tableHeader}>Shift</th>
                            <th style={tableHeader}>Employees</th>
                            <th style={tableHeader}>Route</th>
                            <th style={tableHeader}>Time</th>
                        </tr>
                    </thead>

                    <tbody>
                        {assignments.map((item) => (
                            <tr key={item.id}>
                                <td style={tableCell}>
                                    {item.shiftId}
                                </td>

                                <td style={tableCell}>
                                    {item.employeeNames || "-"}
                                </td>

                                <td style={tableCell}>
                                    {item.route}
                                </td>

                                <td style={tableCell}>
                                    {new Date(
                                        item.assignmentDate
                                    ).toLocaleTimeString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    );
};

const tableHeader = {
    padding: "12px",
    textAlign: "left" as const,
    borderBottom: "1px solid #d1d5db",
};

const tableCell = {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
};

export default ShiftAssignment;
