import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute component
 * Checks if the user is logged in via localStorage
 * If not logged in, redirects to the login page
 */
const ProtectedRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
