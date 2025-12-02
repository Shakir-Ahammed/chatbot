import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { googleCallback } from '../services/auth';
import { Loader2 } from 'lucide-react';

const GoogleCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const token = searchParams.get('token'); // Fallback if backend redirects with token directly
      
      if (token) {
        // If backend redirected with token (Implicit/Hybrid flow or custom redirect)
        localStorage.setItem('accessToken', token);
        // We might need to fetch refresh token separately or it might be in a cookie
        // For now, assume just access token or handle as per backend logic if it differs
        // But based on our auth.js, we expect code exchange.
        // If token is present, we just use it.
        navigate('/admin/dashboard');
        return;
      }

      if (code) {
        try {
          await googleCallback(code);
          navigate('/admin/dashboard');
        } catch (error) {
          console.error('Google login failed', error);
          navigate('/login?error=google_login_failed');
        }
      } else {
        navigate('/login');
      }
    };

    handleCallback();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-slate-900">Authenticating with Google...</h2>
        <p className="text-slate-500 mt-2">Please wait while we log you in.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
