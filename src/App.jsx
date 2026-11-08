import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import ErrorBoundary from './components/common/ErrorBoundary'
import LoadingSpinner from './components/common/LoadingSpinner'
import { useAuth } from './context/AuthContext'

// Lazy-loaded routes for code splitting and optimal loading performance
const HomePage = lazy(() => import('./pages/HomePage'))
const SimplePage = lazy(() => import('./pages/SimplePage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const RegistrationSuccessPage = lazy(() => import('./pages/RegistrationSuccessPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const PrintBiodataPage = lazy(() => import('./pages/PrintBiodataPage'))
const DiscoveryPage = lazy(() => import('./pages/DiscoveryPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const MessagesPage = lazy(() => import('./pages/MessagesPage'))
const PricingPage = lazy(() => import('./pages/PricingPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const DonationPage = lazy(() => import('./pages/DonationPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const AdminSetupPage = lazy(() => import('./pages/admin/AdminSetupPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" replace state={{ from: location.pathname }} />
  )
}

const informationalPages = {
  '/how-it-works': ['How It Works', 'A clear, respectful journey from introduction to a blessed matrimonial beginning.'],
  '/community': ['Community Matchmaking', 'Diverse cultural traditions and values that bring Indian families together.'],
  '/foundation': ['Our Foundation Initiative', 'Envisioning social welfare support for financially disadvantaged families with complete dignity.'],
  '/about': ['About ShubhSadi', 'A premium Indian matrimonial platform grounded in tradition, cultural care, and family trust.'],
}

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner text="Loading ShubhSadi…" />}>
        <Routes>
          <Route element={<SiteLayout />}>
            {/* Public Home & Discovery */}
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/registration-success" element={<RegistrationSuccessPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/donate" element={<DonationPage />} />
            <Route path="/foundation-support" element={<DonationPage />} />
            <Route path="/support-mission" element={<DonationPage />} />
            <Route path="/support-our-mission" element={<DonationPage />} />

            {/* Discovery & Matches (Public preview & protected interaction) */}
            <Route path="/matches" element={<DiscoveryPage />} />
            <Route path="/search-brides" element={<DiscoveryPage />} />
            <Route path="/search-grooms" element={<DiscoveryPage />} />
            <Route path="/recommended-matches" element={<DiscoveryPage />} />
            <Route path="/recently-active" element={<DiscoveryPage />} />

            {/* Protected Account & Profile Routes */}
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/edit"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/preview"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/privacy"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/gallery"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/biodata"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/print"
              element={
                <ProtectedRoute>
                  <PrintBiodataPage />
                </ProtectedRoute>
              }
            />

            {/* Protected Dashboard Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/recommended"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/shortlist"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/interests"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/visitors"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/viewed"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/activity"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/notifications"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/blocked"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/membership"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/messages"
              element={
                <ProtectedRoute>
                  <MessagesPage />
                </ProtectedRoute>
              }
            />
            <Route path="/messages" element={<Navigate to="/dashboard/messages" replace />} />

            {/* Master Admin Administration Routes */}
            <Route path="/admin/setup" element={<AdminSetupPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<AdminPage />} />
            <Route path="/admin/users" element={<AdminPage />} />
            <Route path="/admin/profiles" element={<AdminPage />} />
            <Route path="/admin/matchmaking" element={<AdminPage />} />
            <Route path="/admin/subscriptions" element={<AdminPage />} />
            <Route path="/admin/memberships" element={<Navigate to="/admin/subscriptions" replace />} />
            <Route path="/admin/messages" element={<AdminPage />} />
            <Route path="/admin/notifications" element={<AdminPage />} />
            <Route path="/admin/donations" element={<AdminPage />} />
            <Route path="/admin/content" element={<AdminPage />} />
            <Route path="/admin/languages" element={<AdminPage />} />
            <Route path="/admin/reports-analytics" element={<AdminPage />} />
            <Route path="/admin/settings" element={<AdminPage />} />

            {/* Admin Legacy Route Aliases */}
            <Route path="/admin/approvals" element={<AdminPage />} />
            <Route path="/admin/reports" element={<AdminPage />} />
            <Route path="/admin/communities" element={<AdminPage />} />
            <Route path="/admin/religions" element={<AdminPage />} />
            <Route path="/admin/testimonials" element={<AdminPage />} />
            <Route path="/admin/homepage" element={<AdminPage />} />
            <Route path="/admin/seo" element={<AdminPage />} />
            <Route path="/admin/appearance" element={<AdminPage />} />
            <Route path="/admin/foundation" element={<AdminPage />} />
            <Route path="/admin/activity-logs" element={<AdminPage />} />

            {/* Informational Pages */}
            {Object.entries(informationalPages).map(([path, [title, description]]) => (
              <Route
                key={path}
                path={path}
                element={<SimplePage title={title} description={description} />}
              />
            ))}

            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
