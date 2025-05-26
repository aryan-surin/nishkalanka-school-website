import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../utils/supabaseClient';
import AdmissionForm from '../../components/AdmissionForm';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function ContinueForm() {
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { formId } = router.query;

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // Redirect to login if not authenticated
        router.push('/login');
        return;
      }
      
      setUser(session.user);
      
      // Only fetch form data if formId is available
      if (formId) {
        fetchFormData(formId, session.user.email);
      }
    };
    
    checkAuth();
  }, [formId, router]);

  const fetchFormData = async (id, email) => {
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('admission_forms')
        .select('*')
        .eq('id', id)
        .eq('email', email) // Ensure the form belongs to the logged-in user
        .single();
      
      if (error) throw error;
      
      if (data) {
        setFormData(data);
      } else {
        // No form found or doesn't belong to this user
        router.push('/admission/new');
      }
    } catch (error) {
      console.error('Error loading form data:', error.message);
      router.push('/admission/new');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="continue-form-container">
      <h1>Continue Your Admission Application</h1>
      {user && (
        <div className="user-info-banner">
          <p>You are logged in as: {user.email}</p>
        </div>
      )}
      {formData && <AdmissionForm initialData={formData} />}
    </div>
  );
}
