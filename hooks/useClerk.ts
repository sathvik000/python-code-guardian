import { useUser, useAuth } from '@clerk/clerk-react';

export const useClerkAuth = () => {
  const { user, isLoaded: userLoaded } = useUser();
  const { isSignedIn, signOut, isLoaded: authLoaded } = useAuth();

  return {
    user,
    isSignedIn,
    isLoaded: userLoaded && authLoaded,
    signOut,
  };
};

export { useUser, useAuth };
