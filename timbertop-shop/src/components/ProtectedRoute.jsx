import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { user, token } = useAuth();

    // redirect users who are not logged in
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // prevent ordinary users from accessing admin pages
    if (adminOnly && user.isAdmin !== true) {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default ProtectedRoute;