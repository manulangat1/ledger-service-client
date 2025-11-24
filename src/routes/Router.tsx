import { Route, Routes } from "react-router";
import Login from "../modules/auth/Login";
import ProtectedRoute from "./ProtectedRoute";
import UserDashboard from "../modules/user-dashboard/pages";
import Wallet from "../modules/user-dashboard/pages/Wallet";
import AdminLogin from "../modules/auth/AdminLogin";
import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminDashboard from "../modules/admin-dashboard/pages";
import Analytics from "../modules/admin-dashboard/pages/Analytics";
import AdminLayout from "../modules/Navbar/pages/AdminLayout";
import UserLayout from "../modules/Navbar/pages/UserLayout";

const Router = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        element={
          <ProtectedRoute>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Wallet />} />
        <Route path="/transactions/:id" element={<UserDashboard />} />
      </Route>

      {/* Admin routes */}

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }
      >
        {/* Admin child routes */}
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
};

export default Router;
