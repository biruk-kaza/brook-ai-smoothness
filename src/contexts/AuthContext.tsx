import { createContext, useContext, useEffect, useState } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

const REMEMBER_ME_KEY = "auth_remember_me";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => { },
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    // Check if this is a new browser session without "Remember Me"
    const checkRememberMe = async () => {
      const rememberMe = localStorage.getItem(REMEMBER_ME_KEY);
      const sessionFlag = sessionStorage.getItem(REMEMBER_ME_KEY);

      // If no remember me flag and no session flag, user didn't check "Remember Me"
      // and this is a new browser session - sign them out
      if (!rememberMe && !sessionFlag) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          // There's a session but user didn't want to be remembered
          // This means they closed the browser and came back
          await supabase.auth.signOut();
          return true; // Indicates we signed out
        }
      }
      return false;
    };

    const initializeAuth = async () => {
      // First check remember me status
      const signedOut = await checkRememberMe();

      if (signedOut) {
        setSession(null);
        setUser(null);
        setLoading(false);
        return;
      }

      // Get current session
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        console.error("Error getting session:", error);
      }
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    };

    // Set up auth state listener
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user && (event === 'SIGNED_IN' || event === 'USER_UPDATED')) {
        // Automatically persist OAuth logins
        const provider = session.user.app_metadata.provider;
        if (provider && provider !== 'email') {
          localStorage.setItem(REMEMBER_ME_KEY, "true");
        }
      }

      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    initializeAuth();

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    // Clear remember me flags on sign out
    localStorage.removeItem(REMEMBER_ME_KEY);
    sessionStorage.removeItem(REMEMBER_ME_KEY);
    await supabase.auth.signOut();
  };

  const value = {
    session,
    user,
    loading,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
