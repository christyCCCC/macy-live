import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

/**
 * Component to handle post-OAuth redirect to onboarding
 * Place this in a top-level component (e.g., App.tsx or main page)
 */
export function OnboardingRedirect() {
  const [, setLocation] = useLocation();
  const { user, loading } = useAuth();

  useEffect(() => {
    // Wait for auth to load
    if (loading) return;

    // Check if user just logged in and needs onboarding
    const postLoginRedirect = sessionStorage.getItem("postLoginRedirect");
    
    if (user && postLoginRedirect) {
      // Clear the redirect flag
      sessionStorage.removeItem("postLoginRedirect");
      
      // Check if user has completed onboarding
      if (!user.onboardingCompleted) {
        setLocation(postLoginRedirect);
      }
    }
  }, [user, loading, setLocation]);

  return null;
}
