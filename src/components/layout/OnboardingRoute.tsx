import { Navigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { hasCompletedSubjectAssessment } from '../../lib/assessments';

interface OnboardingRouteProps {
  children: React.ReactNode;
}

/**
 * OnboardingRoute - accessible if:
 * 1. User is logged in and email is verified
 * 2. User hasn't completed math assessment OR subject=english param is present
 */
export default function OnboardingRoute({ children }: OnboardingRouteProps) {
  const { user, profile, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const subject = searchParams.get('subject');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If email is not verified, redirect to verification page
  if (!user.emailVerified) {
    return <Navigate to="/verify" replace />;
  }

  // Check if user has completed the math assessment
  const hasCompletedMath = hasCompletedSubjectAssessment(profile?.completedAssessments, 'math');

  // Allow access if:
  // - User hasn't completed math assessment (initial onboarding)
  // - Subject param is 'english' (english assessment)
  if (hasCompletedMath && subject !== 'english') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

