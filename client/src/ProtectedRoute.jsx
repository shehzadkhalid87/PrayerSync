// Import Navigate so we can redirect users with React Router.
import { Navigate } from "react-router-dom";

// Create a component that protects private pages.
function ProtectedRoute({ children }) {
  // Read the JWT token from localStorage.
  const token = localStorage.getItem("prayersyncToken");

  // If there is no token, redirect the user to the login page.
  if (!token) {
    // Navigate replaces the private page with the login page.
    return <Navigate to="/login" replace />;
  }

  // If a token exists, show the protected page.
  return children;
}

// Export ProtectedRoute so App.js can use it.
export default ProtectedRoute;
