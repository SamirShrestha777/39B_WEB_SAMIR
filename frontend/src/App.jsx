import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider.jsx";
import ScrollToTop from "./components/layout/ScrollToTop.jsx";
import Layout from "./components/layout/Layout.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";
import Landing from "./pages/Home.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Register from "./pages/Register.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import TermsAndConditions from "./pages/TermsAndConditions.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportIssue from "./pages/ReportIssue.jsx";
import MyReports from "./pages/MyReports.jsx";
import ReportDetails from "./pages/ReportDetails.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Profile from "./pages/Profile.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import NotFound from "./pages/NotFound.jsx";
import Announcements from "./pages/Announcements.jsx";
import AdminAnnouncements from "./pages/AdminAnnouncements.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/announcements" element={<Announcements />} />

            <Route path="/dashboard" element={<ProtectedRoute requiredRole="citizen"><Dashboard /></ProtectedRoute>} />
            <Route path="/report/new" element={<ProtectedRoute><ReportIssue /></ProtectedRoute>} />
            <Route path="/my-reports" element={<ProtectedRoute><MyReports /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/profile/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
            <Route path="/reports/:id" element={<ReportDetails />} />
            <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
              <Route element={<RoleRoute roles={["ward_admin"]} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/announcements" element={<AdminAnnouncements />} />
              </Route>
            </Route>
            <Route path="/home" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
