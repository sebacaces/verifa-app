import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
    requireEmailVerified?: boolean;
    requirePhoneVerified?: boolean;
    // Phone verification status isn't directly on the User object in the same standard way as emailVerified 
    // (though phone providers link credentials). We might need to check providerData.
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    requireEmailVerified = false,
    requirePhoneVerified = false
}) => {
    const { currentUser } = useAuth();

    if (!currentUser) {
        // Redirect to login if not authenticated
        return <Navigate to="/login" replace />;
    }

    if (requireEmailVerified && !currentUser.emailVerified) {
        // Redirect to email verification page
        return <Navigate to="/verify-email" replace />;
    }

    // Basic check for phone - if strict phone verification is needed, we would check currentUser.phoneNumber
    // or specific provider data.
    if (requirePhoneVerified && !currentUser.phoneNumber) {
        return <Navigate to="/verify-phone" replace />;
    }

    // Role check could also be added here if needed, e.g. requireRole="admin"

    return <Outlet />;
};

export default ProtectedRoute;
