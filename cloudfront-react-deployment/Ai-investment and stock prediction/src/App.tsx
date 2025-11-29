import { Routes, Route, Navigate } from "react-router-dom"

// Layout Components
import { DashboardLayout } from "./components/layout/dashboard"
import AuthLayout from "./components/layout/auth-layout"

// Pages
import HomePage from "./page"
import LoginPage from "./Auth/login/page"
import RegisterPage from "./Auth/register/page"
import ForgotPasswordPage from "./Auth/forgot-password/page"
import DashboardPage from "./dashboard/dashboards/page"
import PortfolioPage from "./dashboard/portfolio/page"
import AIAdvisorPage from "./dashboard/ai-advisor/page"
import MarketAnalysisPage from "./dashboard/market-analysis/page"
import ProfileSetupPage from "./dashboard/profile-setup/page"
import SettingsPage from "./dashboard/settings/page"

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<HomePage />} />

      {/* Authentication Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="portfolio" element={<PortfolioPage />} />
        <Route path="ai-advisor" element={<AIAdvisorPage />} />
        <Route path="market-analysis" element={<MarketAnalysisPage />} />
        <Route path="profile-setup" element={<ProfileSetupPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Redirect old routes */}
      <Route path="/login" element={<Navigate to="/auth/login" replace />} />
      <Route path="/register" element={<Navigate to="/auth/register" replace />} />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
