import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import AuthRoute from './components/layout/AuthRoute';
import EmailVerificationRoute from './components/layout/EmailVerificationRoute';
import OnboardingRoute from './components/layout/OnboardingRoute';
import ProtectedRoute from './components/layout/ProtectedRoute';
import SubscriptionRoute from './components/layout/SubscriptionRoute';
import ScrollToTop from './components/ScrollToTop';
import { ToastProvider } from './components/ui/Toast';
import { AuthProvider } from './contexts/AuthContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Lazy load all page components
const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const EmailVerificationPage = lazy(() => import('./pages/EmailVerificationPage'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const PracticeAttemptPage = lazy(() => import('./pages/PracticeAttemptPage'));
const MockTestsPage = lazy(() => import('./pages/MockTestsPage'));
const MockInstructionsPage = lazy(() => import('./pages/MockInstructionsPage'));
const MockModule2InstructionsPage = lazy(() => import('./pages/MockModule2InstructionsPage'));
const MockTestAttemptPage = lazy(() => import('./pages/MockTestAttemptPage'));
const MockResultsPage = lazy(() => import('./pages/MockResultsPage'));
const AITutorPage = lazy(() => import('./pages/AITutorPage'));
const ResultsPage = lazy(() => import('./pages/ResultsPage'));
const TestResultsPage = lazy(() => import('./pages/TestResultsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const AITutorFeaturePage = lazy(() => import('./pages/AITutorFeaturePage'));
const StudyPlansFeaturePage = lazy(() => import('./pages/StudyPlansFeaturePage'));
const MockTestsFeaturePage = lazy(() => import('./pages/MockTestsFeaturePage'));
const PracticeTestsFeaturePage = lazy(() => import('./pages/PracticeTestsFeaturePage'));
const TipsAndTricksPage = lazy(() => import('./pages/TipsAndTricksPage'));
const TipDetailPage = lazy(() => import('./pages/TipDetailPage'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <ToastProvider>
            <BrowserRouter>
              <ScrollToTop />
              <AppLayout>
                <Routes>
                    <Route
                      path="/"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <LandingPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/login"
                      element={
                        <AuthRoute>
                          <Suspense fallback={<PageLoader />}>
                            <LoginPage />
                          </Suspense>
                        </AuthRoute>
                      }
                    />
                    <Route
                      path="/signup"
                      element={
                        <AuthRoute>
                          <Suspense fallback={<PageLoader />}>
                            <SignupPage />
                          </Suspense>
                        </AuthRoute>
                      }
                    />

                    <Route
                      path="/verify"
                      element={
                        <EmailVerificationRoute>
                          <Suspense fallback={<PageLoader />}>
                            <EmailVerificationPage />
                          </Suspense>
                        </EmailVerificationRoute>
                      }
                    />

                    <Route
                      path="/onboarding"
                      element={
                        <OnboardingRoute>
                          <Suspense fallback={<PageLoader />}>
                            <OnboardingPage />
                          </Suspense>
                        </OnboardingRoute>
                      }
                    />

                    <Route
                      path="/subscribe"
                      element={
                        <SubscriptionRoute>
                          <Suspense fallback={<PageLoader />}>
                            <SubscriptionPage />
                          </Suspense>
                        </SubscriptionRoute>
                      }
                    />

                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <DashboardPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/lesson"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <LessonPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/practice"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <PracticePage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/practice/attempt"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <PracticeAttemptPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-tests"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockTestsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-test/instructions"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockInstructionsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-test/module-2-instructions"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockModule2InstructionsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-test/attempt/:module"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockTestAttemptPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-test/result"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockResultsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mock-tests/:testId/attempt"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <MockTestAttemptPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/ai-tutor"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <AITutorPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/results"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <ResultsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/practice/result"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <TestResultsPage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Suspense fallback={<PageLoader />}>
                            <ProfilePage />
                          </Suspense>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/about"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <AboutUsPage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/contact"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <ContactPage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/privacy"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <PrivacyPolicyPage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/terms"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <TermsOfServicePage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/features/ai-tutor"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <AITutorFeaturePage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/features/study-plans"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <StudyPlansFeaturePage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/features/mock-tests"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <MockTestsFeaturePage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/features/practice-tests"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <PracticeTestsFeaturePage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/tips"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <TipsAndTricksPage />
                        </Suspense>
                      }
                    />

                    <Route
                      path="/tips/:slug"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <TipDetailPage />
                        </Suspense>
                      }
                    />

                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </AppLayout>
              </BrowserRouter>
            </ToastProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </ThemeProvider>
  );
}

export default App;
