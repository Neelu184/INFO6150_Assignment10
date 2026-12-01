import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getHomePath } from "../utils/roles";

function ProtectedRoute({ children, allowedRole }) {
  const user = useSelector((state) => state.auth.user);

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in, but wrong role for this page
  if (allowedRole && user.type !== allowedRole) {
    return <Navigate to={getHomePath(user.type)} replace />;
  }

  return children;
}

export default ProtectedRoute;