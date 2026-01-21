import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const hasToken = Boolean(localStorage.getItem('token'));

    if (!isLoggedIn || !hasToken) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
