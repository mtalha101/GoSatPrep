import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { hasCompletedSubjectAssessment } from '../../lib/assessments';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute - requires authentication, email verification, and completed math assessment
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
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

  // Check email verification
  if (!user.emailVerified) {
    return <Navigate to="/verify" replace />;
  }

  // Check assessment completion
  const hasCompletedMath = hasCompletedSubjectAssessment(profile?.completedAssessments, 'math');
  if (!hasCompletedMath) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}
