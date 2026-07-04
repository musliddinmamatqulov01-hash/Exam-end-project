import { Navigate, useLocation } from "react-router";
import { getToken } from "./token";

export function ProtectedRoute({ children }) {
    const token = getToken();
    const location = useLocation();
    
    if (!token) {
        return <Navigate to='/login' state={{ from: location }} replace />;
    }
    
    return <>{children}</>;
}
