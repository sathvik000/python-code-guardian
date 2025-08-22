// Simple navigation utilities for auth pages
export const navigateToLanding = () => {
  window.history.pushState({}, '', '/');
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export const navigateToSignIn = () => {
  window.history.pushState({}, '', '/sign-in');
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export const navigateToSignUp = () => {
  window.history.pushState({}, '', '/sign-up');
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export const navigateToDashboard = () => {
  window.history.pushState({}, '', '/dashboard');
  window.dispatchEvent(new PopStateEvent('popstate'));
};
