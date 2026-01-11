import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const currentUser = useSelector(
    (state) => state.users.currentUser
  );

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(currentUser.role)
  ){
    return <Navigate to="/" replace />;
  }

  return children;
}
