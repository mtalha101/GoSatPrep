import { Bell, CreditCard, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Input from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useTheme } from '../contexts/ThemeContext';

export default function ProfilePage() {
  const { profile } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { isSubscribed, subscriptionStatus, subscriptionType, managementURL, loading: subscriptionLoading } = useSubscription();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);

  const getSubscriptionPlanName = () => {
    if (!subscriptionType) return 'Free Plan';
    switch (subscriptionType) {
      case 'monthly':
        return 'Monthly Plan';
      case 'quarterly':
        return 'Quarterly Plan';
      case 'annual':
        return 'Annual Plan';
      default:
        return 'Premium Plan';
    }
  };

  const getSubscriptionStatusBadge = () => {
    switch (subscriptionStatus) {
      case 'active':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            Active
          </span>
        );
      case 'expired':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
            Expired
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
            Free
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">
          Profile & Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
              Profile Information
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? 'Cancel' : 'Edit'}
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          <div className="flex items-center gap-6 mb-6">
            <div className="h-20 w-20 rounded-full bg-primary-500 flex items-center justify-center text-white text-3xl font-bold">
              {profile?.displayName?.charAt(0).toUpperCase()}
            </div>
            {editMode && (
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <Input
              label="Display Name"
              value={profile?.displayName || ''}
              disabled={!editMode}
            />
            <Input
              label="Email"
              type="email"
              value="user@example.com"
              disabled
              helperText="Email cannot be changed"
            />

            {editMode && (
              <div className="flex gap-3">
                <Button>Save Changes</Button>
                <Button variant="ghost" onClick={() => setEditMode(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </CardBody>
      </Card>

      {/* Subscription Management */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
            Subscription
          </h2>
        </CardHeader>
        <CardBody>
          {subscriptionLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="text-gray-600 dark:text-gray-400 mt-4">Loading subscription details...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary-50 dark:bg-primary-950 rounded-lg">
                    <CreditCard className="text-primary-600 dark:text-primary-400" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-lg">
                      {getSubscriptionPlanName()}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      {getSubscriptionStatusBadge()}
                    </div>
                  </div>
                </div>
                {isSubscribed ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => managementURL && window.open(managementURL, '_blank')}
                    disabled={!managementURL}
                  >
                    Manage Billing
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => navigate('/subscribe')}
                  >
                    Upgrade
                  </Button>
                )}
              </div>

              {isSubscribed ? (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Billing Cycle</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {subscriptionType === 'monthly' && 'Monthly'}
                        {subscriptionType === 'quarterly' && 'Every 3 months'}
                        {subscriptionType === 'annual' && 'Yearly'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Status</span>
                      <span className="font-medium text-gray-900 dark:text-white capitalize">
                        {subscriptionStatus}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Upgrade to Premium to unlock unlimited access to all features, personalized study plans, and expert AI tutoring.
                  </p>
                </div>
              )}
            </div>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
            Study Preferences
          </h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Daily Goal (minutes)
              </label>
              <Input
                type="number"
                value={profile?.dailyGoalMinutes || 30}
                min={15}
                max={180}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Preferred Subjects
              </label>
              <div className="flex gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  <span className="text-gray-700 dark:text-gray-300">Math</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  <span className="text-gray-700 dark:text-gray-300">English</span>
                </label>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
            Notifications
          </h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="text-gray-400" size={20} />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Email Notifications</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive study reminders and progress updates
                  </p>
                </div>
              </div>
              <input type="checkbox" defaultChecked className="rounded border-gray-300" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="text-gray-400" size={20} />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Push Notifications</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get notified about new content and achievements
                  </p>
                </div>
              </div>
              <input type="checkbox" className="rounded border-gray-300" />
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
            Appearance
          </h2>
        </CardHeader>
        <CardBody>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="text-gray-400" size={20} />
              ) : (
                <Sun className="text-gray-400" size={20} />
              )}
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {darkMode ? 'Enabled' : 'Disabled'}
                </p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-primary-600' : 'bg-gray-200'
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
