import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PermissionRoute = ({ permission, children }) => {
  const { hasPermission } = useAuth();

  if (!hasPermission(permission)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

export default PermissionRoute;
