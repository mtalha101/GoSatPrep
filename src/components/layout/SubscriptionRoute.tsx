import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { hasCompletedSubjectAssessment } from '../../lib/assessments';

interface SubscriptionRouteProps {
  children: React.ReactNode;
}

/**
 * SubscriptionRoute - accessible if:
 * 1. User is logged in and email is verified
 * 2. User has completed math assessment (finished onboarding)
 * 
 * Note: We allow subscribed users to access this page in case they want to upgrade/manage subscription
 */
export default function SubscriptionRoute({ children }: SubscriptionRouteProps) {
  const { user, profile, loading } = useAuth();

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

  // Check if user has completed the math assessment (onboarding)
  const hasCompletedMath = hasCompletedSubjectAssessment(profile?.completedAssessments, 'math');
  
  if (!hasCompletedMath) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}

