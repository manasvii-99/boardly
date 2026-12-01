import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Navbar } from "./components/Navbar/Navbar";
import { Sidebar } from "./components/Sidebar";
import Loader from "./components/Loader";
import ErrorBoundary from "./components/ErrorBoundary";

// Routes (lazy-loaded for code splitting)
const Communities = lazy(() => import("./pages/Communities"));
const MentorBooking = lazy(() => import("./components/MentorBooking"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const Contact = lazy(() => import("./pages/Contact"));
const Settings = lazy(() => import("./pages/Settings"));
const SlotListPage = lazy(() => import("./pages/Slot/SlotList"));
const SlotAddPage = lazy(() => import("./pages/Slot/SlotAdd"));
const NotFoundPage = lazy(() => import("./pages/404"));
const NoAccessPage = lazy(() => import("./pages/403"));
const Home = lazy(() => import("./pages/Home").then((m) => ({ default: m.Home })));
const Subjects = lazy(() => import("./pages/Subjects"));
const SubjectContent = lazy(() => import("./pages/SubjectContent"));
const PYQList = lazy(() => import("./pages/PYQList"));
const ChapterList = lazy(() => import("./pages/ChapterList"));
const TopperSolution = lazy(() => import("./pages/TopperSolution"));
const Attempt = lazy(() => import("./pages/Attempt"));
const ChapterQuestions = lazy(() => import("./pages/ChapterQuestions"));
const Upload = lazy(() => import("./pages/Upload"));
const Subscriptions = lazy(() => import("./pages/Subscriptions"));
const ForgotPassword = lazy(() => import("./components/Landing/ForgotPassword"));
const ResetPassword = lazy(() => import("./components/Landing/ResetPassword"));
const Demo = lazy(() => import("./pages/Demo/main"));
const DemoPYQList = lazy(() => import("./pages/Demo/PYQList"));
const DemoAttempt = lazy(() => import("./pages/Demo/Attempt"));
const DemoVideoSolution = lazy(() => import("./pages/Demo/TopperSolution"));

const ProtectedRoute = ({ children, hideSidebar = false, roles = [] }) => {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/landing" replace />;
  }

  if (roles.length > 0 && !roles.includes(currentUser?.type)) {
    return <Navigate to="/403" replace />;
  }

  return (
    <>
      <Navbar />
      <div className={hideSidebar ? "" : "md:ml-16"}>
        {!hideSidebar && <Sidebar />}
        {children}
      </div>
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <Toaster richColors position="top-right" />
          <ErrorBoundary>
            <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/landing" element={<LandingPage />} />
              <Route path="/demo/:class" element={<Demo />} />
              <Route path="/demo/:class/:subject" element={<DemoPYQList />} />
              <Route path="/demo/:class/:subject/pyq" element={<DemoAttempt />} />
              <Route path="/demo/:class/:subject/topper-solution" element={<DemoVideoSolution />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth/reset-password/:token" element={<ResetPassword />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/403" element={<NoAccessPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/" element={
                <ProtectedRoute roles={['student', 'mentor']}>
                  <Home />
                </ProtectedRoute>
              } />
            <Route path="/subjects" element={
              <ProtectedRoute roles={['student']}>
                <Subjects />
              </ProtectedRoute>
            } />
            <Route path="/communities" element={
              <ProtectedRoute roles={['student']}>
                <Communities />
              </ProtectedRoute>
            } />
            <Route path="/mentorship" element={
              <ProtectedRoute roles={['student']}>
                <MentorBooking />
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute roles={['student', 'mentor']}>
                <Settings />
              </ProtectedRoute>
            } />
            <Route path="/subscriptions" element={
              <ProtectedRoute roles={['student']}>
                <Subscriptions />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject" element={
              <ProtectedRoute roles={['student']}>
                <SubjectContent />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/pyq" element={
              <ProtectedRoute roles={['student']}>
                <PYQList />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/chapters" element={
              <ProtectedRoute roles={['student']}>
                <ChapterList />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/chapters/:chapterId" element={
              <ProtectedRoute roles={['student']}>
                <ChapterQuestions />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/pyq/:year/topper-solution" element={
              <ProtectedRoute roles={['student']}>
                <TopperSolution />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/pyq/:year/attempt" element={
              <ProtectedRoute roles={['student']} hideSidebar={true}>
                <Attempt />
              </ProtectedRoute>
            } />
            <Route path="/subject/:subject/upload" element={
              <ProtectedRoute roles={['student']}>
                <Upload />
              </ProtectedRoute>
            } />
            <Route path="/slot/" element={
              <ProtectedRoute roles={['mentor']}>
                <SlotListPage />
              </ProtectedRoute>
            } />
            <Route path="/slot/add" element={
              <ProtectedRoute roles={['mentor']}>
                <SlotAddPage />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}