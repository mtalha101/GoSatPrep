import { Mail, RefreshCw, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';

export default function EmailVerificationPage() {
  const { user, signOut, sendVerificationEmail, reloadUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Check if user is verified and redirect
  useEffect(() => {
    if (user?.emailVerified) {
      navigate('/onboarding');
    }
  }, [user?.emailVerified, navigate]);

  const handleResendEmail = async () => {
    setLoading(true);
    setMessage(null);
    
    const result = await sendVerificationEmail();
    setLoading(false);
    
    if (result.error) {
      setMessage({ type: 'error', text: 'Failed to send verification email. Please try again.' });
    } else {
      setMessage({ type: 'success', text: 'Verification email sent! Please check your inbox.' });
    }
  };

  const handleVerifyEmail = async () => {
    setLoading(true);
    setMessage(null);
    
    // Reload user to get latest verification status
    await reloadUser();
    
    setLoading(false);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-md w-full">
        <Card>
          <CardBody className="text-center space-y-6 p-8">
            <div className="bg-warning-100 dark:bg-warning-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Mail className="text-warning-600 dark:text-warning-400" size={32} />
            </div>
            
            <div>
              <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-2">
                Verify Your Email
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                We've sent a verification email to
              </p>
              <p className="font-medium text-gray-900 dark:text-white mt-1">
                {user?.email}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Please check your inbox and click the verification link to continue.
              </p>
            </div>

            {message && (
              <div className={`p-3 rounded-lg text-sm ${
                message.type === 'success' 
                  ? 'bg-green-50 dark:bg-green-900 text-green-800 dark:text-green-200' 
                  : 'bg-red-50 dark:bg-red-900 text-red-800 dark:text-red-200'
              }`}>
                {message.text}
              </div>
            )}

            <div className="space-y-3">
              <Button
                onClick={handleVerifyEmail}
                disabled={loading}
                size="lg"
                className="w-full"
              >
                <Mail size={18} className="mr-2" />
                I've Verified My Email
              </Button>

              <Button
                onClick={handleResendEmail}
                disabled={loading}
                variant="outline"
                size="lg"
                className="w-full"
              >
                <RefreshCw size={18} className="mr-2" />
                Resend Verification Email
              </Button>

              <Button
                onClick={handleSignOut}
                disabled={loading}
                variant="ghost"
                size="lg"
                className="w-full"
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

