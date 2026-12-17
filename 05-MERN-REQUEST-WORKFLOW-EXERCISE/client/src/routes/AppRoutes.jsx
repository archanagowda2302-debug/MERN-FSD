
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

import UserDashboard from "../pages/user/UserDashboard";
import CreateRequest from "../pages/user/CreateRequest";
import MyRequests from "../pages/user/MyRequests";
import RequestDetails from "../pages/user/RequestDetails";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AllRequests from "../pages/admin/AllRequests";
import ReviewRequest from "../pages/admin/ReviewRequest";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/create-request" element={<CreateRequest />} />
          <Route path="/user/my-requests" element={<MyRequests />} />
          <Route path="/user/requests/:id" element={<RequestDetails />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/requests" element={<AllRequests />} />
          <Route path="/admin/requests/:id" element={<ReviewRequest />} />
        </Route>
      </Route>

      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}

export default AppRoutes;
