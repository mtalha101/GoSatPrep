import { LayoutDashboard, Lightbulb, LogIn, LogOut, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../ui/Button';

// Sidebar toggle props removed for now, but kept interface for future use
interface NavbarProps {
  // onMenuToggle?: () => void;
  // isSidebarOpen?: boolean;
}

export default function Navbar(_props?: NavbarProps) {
  const { user, profile, loading, signOut } = useAuth();
  const isAuthenticated = !loading && user !== null;
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 w-full backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <Link to="/" className="flex items-center group">
                <img
                  src="/logo.png"
                  alt="SAT Prep AI"
                  className="h-8 sm:h-10 md:h-12 w-auto object-contain transition-opacity group-hover:opacity-80"
                />
              </Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Tips and Tricks Link */}
              <Link
                to="/tips"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Lightbulb size={16} />
                <span>Tips</span>
              </Link>

              {isAuthenticated ? (
                <>
                  {/* Desktop Dropdown */}
                  <div className="hidden md:block relative group">
                    <button className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium text-xs sm:text-sm">
                        {profile?.displayName?.charAt(0).toUpperCase() || 'T'}
                      </div>
                    </button>

                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <User size={16} />
                        Profile
                      </Link>
                      <button
                        onClick={signOut}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  </div>

                  {/* Mobile Profile Button */}
                  <button
                    onClick={() => setIsMobileSidebarOpen(true)}
                    className="md:hidden flex items-center gap-2 p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium text-xs sm:text-sm">
                      {profile?.displayName?.charAt(0).toUpperCase() || 'T'}
                    </div>
                  </button>
                </>
              ) : !loading && (
                <Link to="/login">
                  <Button size="sm" variant="outline">
                    <LogIn size={16} className="mr-2" />
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay - Independent of navbar */}
      {isMobileSidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-50"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar - Independent of navbar */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-72 bg-white dark:bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ${isMobileSidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium">
                {profile?.displayName?.charAt(0).toUpperCase() || 'T'}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {profile?.displayName || 'Test User'}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto">
            <nav className="p-2">
              <Link
                to="/tips"
                onClick={() => setIsMobileSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Lightbulb size={20} />
                <span className="font-medium">Tips & Tricks</span>
              </Link>
              <Link
                to="/dashboard"
                onClick={() => setIsMobileSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <LayoutDashboard size={20} />
                <span className="font-medium">Dashboard</span>
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMobileSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <User size={20} />
                <span className="font-medium">Profile</span>
              </Link>
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={() => {
                signOut();
                setIsMobileSidebarOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
