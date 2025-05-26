import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../utils/supabaseClient';

export default function Login() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check for current authenticated session
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        setUser(session.user);
        checkForDraftForm(session.user.email);
      }
    };
    
    checkUser();
    
    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUser(session.user);
          checkForDraftForm(session.user.email);
        }
        if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );
    
    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);
  
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      }
    });
    
    if (error) {
      console.error('Error logging in with Google:', error.message);
    }
  };
  
  // Check if user has a draft form
  const checkForDraftForm = async (email) => {
    try {
      const { data, error } = await supabase
        .from('admissions')  // Changed from 'admission_forms' to 'admissions'
        .select('id, form_data, is_submitted')
        .eq('email', email)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error checking for draft form:', error.message);
        return;
      }
      
      if (data && !data.is_submitted) {
        // Redirect to continue the form
        router.push(`/admissions/form?draft=${data.id}`);
      } else {
        // Redirect to new form
        router.push('/admissions/form');
      }
    } catch (error) {
      console.error('Error checking for draft form:', error.message);
    }
  };

  return (
    <div className="login-container">
      {user ? (
        <div className="user-info">
          <p>Welcome, {user.email}</p>
          <button 
            onClick={() => supabase.auth.signOut()}
            className="logout-button"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <button 
          onClick={handleGoogleLogin}
          className="google-login-button"
        >
          Login with Google
        </button>
      )}
    </div>
  );
}
