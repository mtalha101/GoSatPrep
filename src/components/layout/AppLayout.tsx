import { ReactNode, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const publicRoutes = ['/', '/login', '/signup', '/reset-password'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  // Dedicated routes (no header/sidebar)
  const isAttemptRoute = location.pathname.includes('/attempt');
  const isResultRoute = location.pathname.includes('/result');
  const isOnboardingRoute = location.pathname === '/onboarding';
  const isEmailVerificationRoute = location.pathname === '/verify';
  const isLessonRoute = location.pathname === '/lesson';
  const isDedicatedRoute = isAttemptRoute || isResultRoute || isOnboardingRoute || isEmailVerificationRoute || isLessonRoute;

  // Sidebar hidden for now, but kept for future use
  const showSidebar = false; // !isPublicRoute && !isDedicatedRoute;
  const showNavbar = !isDedicatedRoute;

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  // For dedicated routes (attempt pages), render children directly without layout
  if (isDedicatedRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen">
      {showNavbar && <Navbar />}
      <div className="flex relative">
        {showSidebar && (
          <>
            {/* Sidebar - toggled with hamburger menu */}
            <div
              className={`fixed left-0 top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-transform duration-300 ease-in-out z-50 w-64 ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
              <Sidebar onNavigate={toggleMobileSidebar} />
            </div>
            {/* Overlay for mobile */}
            {isMobileSidebarOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40 top-14 sm:top-16"
                onClick={toggleMobileSidebar}
              />
            )}
          </>
        )}
        <main
          className="flex-1 transition-all duration-300 w-full"
        >
          {/* Full-width pages don't need container padding as they have full-width sections */}
          {['/', '/about', '/contact', '/privacy', '/terms', '/features/ai-tutor', '/features/study-plans', '/features/mock-tests', '/features/practice-tests'].includes(location.pathname) || location.pathname.startsWith('/tips') ? (
            children
          ) : (
            <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
              {children}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
