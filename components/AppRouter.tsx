import React from 'react';
import { useClerkAuth } from '../hooks/useClerk';
import App from '../App';
import SignInPage from './auth/SignInPage';
import SignUpPage from './auth/SignUpPage';
import LandingPage from './LandingPage';

type Route = 'landing' | 'sign-in' | 'sign-up' | 'dashboard';

const AppRouter: React.FC = () => {
  const { isSignedIn, isLoaded } = useClerkAuth();
  const [currentRoute, setCurrentRoute] = React.useState<Route>('landing');
  const [hasVisitedLanding, setHasVisitedLanding] = React.useState(false);

  // Listen for URL changes
  React.useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname;
      if (path.includes('sign-in')) {
        setCurrentRoute('sign-in');
        setHasVisitedLanding(true);
      } else if (path.includes('sign-up')) {
        setCurrentRoute('sign-up');
        setHasVisitedLanding(true);
      } else if (path.includes('dashboard')) {
        setCurrentRoute('dashboard');
      } else {
        setCurrentRoute('landing');
      }
    };

    // Initial route check
    handleRouteChange();

    // Listen for navigation events
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Show loading state while Clerk is initializing
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mb-4 flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm mx-auto">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
          <p className="text-gray-600">Loading application...</p>
        </div>
      </div>
    );
  }

  // Flow: Landing Page → Authentication → Project Dashboard
  
  // 1. If user is signed in and has visited landing, show the main app
  if (isSignedIn && hasVisitedLanding) {
    return <App />;
  }
  
  // 2. If user is signed in but hasn't visited landing, redirect to landing first
  if (isSignedIn && !hasVisitedLanding && currentRoute !== 'landing') {
    window.history.pushState({}, '', '/');
    setCurrentRoute('landing');
    return <LandingPage onEnterApp={() => {
      setHasVisitedLanding(true);
      window.history.pushState({}, '', '/dashboard');
      setCurrentRoute('dashboard');
    }} />;
  }

  // 3. Show landing page first
  if (currentRoute === 'landing') {
    return <LandingPage onEnterApp={() => {
      setHasVisitedLanding(true);
      if (isSignedIn) {
        window.history.pushState({}, '', '/dashboard');
        setCurrentRoute('dashboard');
      } else {
        window.history.pushState({}, '', '/sign-in');
        setCurrentRoute('sign-in');
      }
    }} />;
  }

  // 4. Show authentication pages if user is not signed in
  if (!isSignedIn) {
    switch (currentRoute) {
      case 'sign-up':
        return <SignUpPage />;
      case 'sign-in':
      default:
        return <SignInPage />;
    }
  }

  // Fallback
  return <App />;
};

export default AppRouter;
