import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isAuthenticated, getCurrentUser } from '../services/auth';

const ProtectedRoute = () => {
  const [isAuth, setIsAuth] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      const auth = isAuthenticated();
      if (!auth) {
        setIsAuth(false);
        return;
      }
      
      try {
        // Optionally verify token validity by fetching user
        await getCurrentUser();
        setIsAuth(true);
      } catch (error) {
        setIsAuth(false);
      }
    };
    
    checkAuth();
  }, []);

  if (isAuth === null) {
    // Loading state
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return isAuth ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
};

export default ProtectedRoute;
