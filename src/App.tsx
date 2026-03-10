import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { Dashboard } from "@/pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Placeholders for other routes */}
          <Route path="/courses" element={<div className="p-6">Courses Page</div>} />
          <Route path="/internship" element={<div className="p-6">Internship Page</div>} />
          <Route path="/bootcamp" element={<div className="p-6">Bootcamp Page</div>} />
          <Route path="/profile" element={<div className="p-6">Profile Page</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
