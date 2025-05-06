import React from 'react';
import { supabase } from '../utils/supabaseClient';
import useAuth from '../utils/useAuth';

export default function UserHeader() {
  const { user, loading } = useAuth();
  
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };
  
  if (loading) {
    return <div className="user-header-placeholder">Loading...</div>;
  }
  
  return (
    <div className="user-header">
      {user ? (
        <div className="logged-in-user">
          <span className="user-email">{user.email}</span>
          <button onClick={handleSignOut} className="sign-out-btn">Sign Out</button>
        </div>
      ) : (
        <div className="not-logged-in">
          <a href="/login" className="login-link">Login</a>
        </div>
      )}
    </div>
  );
}
