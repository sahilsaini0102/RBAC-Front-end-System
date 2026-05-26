import { Route, Routes } from "react-router-dom";

import AccessDenied from "../pages/AccessDenied";
import LoginForm from "../pages/LoginForm";

import ProtectedRoute from "./ProtectedRoutes";

import DashboardLayout from "../layout/DashboardLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import UserManagement from "../pages/admin/UserManagement";
import ManagerDashboard from "../pages/manager/ManagerDashboard";
import Reports from "../pages/manager/Reports";
import Profile from "../pages/user/Profile";
import UserDashboard from "../pages/user/UserDashboard";
// import UserManagement from "../pages/admin/UserManagement";

// import ManagerDashboard from "../pages/manager/ManagerDashboard";
// import Reports from "../pages/manager/Reports";

// import UserDashboard from "../pages/user/UserDashboard";
// import Profile from "../pages/user/Profile";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <UserManagement />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/manager"
        element={
          <ProtectedRoute allowedRoles={["manager"]}>
            <DashboardLayout>
              <ManagerDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={["manager"]}>
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRoles={["user"]}>
            <DashboardLayout>
              <UserDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={["user"]}>
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route path="/access-denied" element={<AccessDenied />} />
    </Routes>
  );
};

export default AppRoutes;
