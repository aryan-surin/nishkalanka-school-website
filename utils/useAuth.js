import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from './supabaseClient';

export default function useAuth({ redirectTo = '', redirectIfFound = false } = {}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Get current auth state from session
    const getInitialSession = async () => {
      setLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      
      setUser(session?.user ?? null);
      setLoading(false);
      
      if (redirectTo && ((redirectIfFound && session) || (!redirectIfFound && !session))) {
        router.push(redirectTo);
      }
    };

    getInitialSession();

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      
      if (redirectTo && ((redirectIfFound && currentUser) || (!redirectIfFound && !currentUser))) {
        router.push(redirectTo);
      }
    });

    // Cleanup the subscription
    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, [redirectTo, redirectIfFound, router]);

  return { user, loading };
}
