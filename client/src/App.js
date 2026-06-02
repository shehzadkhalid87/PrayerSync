// Import BrowserRouter, Navigate, Route, and Routes so the app can have pages.
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Import the add meeting page.
import AddMeetingPage from "./AddMeetingPage";

// Import the premium dashboard page.
import DashboardPage from "./DashboardPage";

// Import the Login page.
import Login from "./Login";

// Import the public landing page.
import LandingPage from "./LandingPage";

// Import the payment cancel page.
import PaymentCancel from "./PaymentCancel";

// Import the payment success page.
import PaymentSuccess from "./PaymentSuccess";

// Import the pricing page.
import Pricing from "./Pricing";

// Import the protected route wrapper.
import ProtectedRoute from "./ProtectedRoute";

// Import the Register page.
import Register from "./Register";

// Create the main App component.
function App() {
  // Return the routed React application.
  return (
    // BrowserRouter enables client-side routing.
    <BrowserRouter>
      {/* Routes defines each page in the app. */}
      <Routes>
        {/* Show the login page at /login. */}
        <Route path="/login" element={<Login />} />

        {/* Show the register page at /register. */}
        <Route path="/register" element={<Register />} />

        {/* Show the pricing page at /pricing. */}
        <Route path="/pricing" element={<Pricing />} />

        {/* Show the payment success page. */}
        <Route path="/payment-success" element={<PaymentSuccess />} />

        {/* Show the payment cancel page. */}
        <Route path="/payment-cancel" element={<PaymentCancel />} />

        {/* Show the public landing page at /. */}
        <Route path="/" element={<LandingPage />} />

        {/* Protect the main dashboard at /dashboard. */}
        <Route
          path="/dashboard"
          element={
            // ProtectedRoute redirects to login when there is no token.
            <ProtectedRoute>
              {/* Dashboard contains the main PrayerSync app features. */}
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Protect the add meeting page at /add-meeting. */}
        <Route
          path="/add-meeting"
          element={
            // ProtectedRoute redirects to login when there is no token.
            <ProtectedRoute>
              {/* AddMeetingPage contains the premium meeting form. */}
              <AddMeetingPage />
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown URLs back to the landing page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

// Export App so main.jsx can import and render it.
export default App;
