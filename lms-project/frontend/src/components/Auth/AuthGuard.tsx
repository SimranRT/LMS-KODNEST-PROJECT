import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/lms-project/frontend/src/store/authStore';

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { user, token } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user || !token) {
      navigate('/auth/login', { state: { from: location } });
    }
  }, [user, token, navigate, location]);

  if (!user || !token) {
    return null;
  }

  return <>{children}</>;
};
