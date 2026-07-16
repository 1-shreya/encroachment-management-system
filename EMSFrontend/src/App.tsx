import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import EncroachmentList from "./pages/Enchrochments/EncroachmentList";
import EncroachmentRegistration from "./pages/Enchrochments/EncroachmentRegistration";
import EncroachmentDetails from "./pages/Enchrochments/EncroachmentDetails";
import EncroachmentUpdate from "./pages/Enchrochments/EncroachmentUpdate";
import ActionRegistration from "./pages/Actions/ActionRegistration";
import ShiftRegistration from "./pages/Shifts/ShiftRegistration";
import ShiftList from "./pages/Shifts/ShiftList";
import ShiftAssignment from "./pages/Shifts/ShiftAssignment";
import ApprovalList from "./pages/Approval/ApprovalList";
import ReportsDashboard from "./pages/Reports/ReportsDashboard";
import EmployeeRegistration from "./pages/Employee/EmployeeRegistration";


function App() {
  return (
    <MainLayout>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/encroachments" />}
        />

        <Route
          path="/encroachments"
          element={<EncroachmentList />}
        />

        <Route
          path="/encroachments/register"
          element={<EncroachmentRegistration />}
        />

        <Route
          path="/encroachments/details/:id"
          element={<EncroachmentDetails />}
        />

        <Route
          path="/encroachments/update/:id"
          element={<EncroachmentUpdate />}
        />
        <Route
          path="/actions/register"
          element={<ActionRegistration />}
        />
        <Route
          path="/shifts/register"
          element={<ShiftRegistration />}
        />
        <Route
          path="/shifts"
          element={<ShiftList />}
        />
        <Route
          path="/shifts/assign"
          element={<ShiftAssignment />}
        />
        <Route
          path="/approval"
          element={<ApprovalList />}
        />
        <Route
          path="/reports"
          element={<ReportsDashboard />}
        />
        <Route
          path="/employees"
          element={<EmployeeRegistration />}
        />
      </Routes>

    </MainLayout>
  );
}

export default App;