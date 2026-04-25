import { Navigate } from "react-router-dom";

function CheckAuth({ children, protectedRoute }) {
  const token = localStorage.getItem("token");


  if (protectedRoute && !token) {
    return <Navigate to="/login" replace />;
  }

  // 🔓 Public route (login/signup page
  if (!protectedRoute && token) {
    return <Navigate to="/" replace />;
  }

 
  return children;
}

export default CheckAuth;