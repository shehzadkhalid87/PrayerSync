// Import axios so the page can call the backend login API.
import axios from "axios";

// Import useState so the form can remember input values and messages.
import { useState } from "react";

// Import Link and useNavigate from React Router.
import { Link, useNavigate } from "react-router-dom";

// Store the backend API URL in one place.
const API_URL = "http://localhost:5001/api";

// Create the Login page component.
function Login() {
  // Store the email typed by the user.
  const [email, setEmail] = useState("");

  // Store the password typed by the user.
  const [password, setPassword] = useState("");

  // Store form error messages.
  const [errorMessage, setErrorMessage] = useState("");

  // Store whether the login request is running.
  const [isLoading, setIsLoading] = useState(false);

  // Create a navigation function for redirects.
  const navigate = useNavigate();

  // Run this function when the login form is submitted.
  const handleSubmit = async (event) => {
    // Stop the browser from refreshing the page.
    event.preventDefault();

    // Clear any old error message.
    setErrorMessage("");

    // Show the loading state.
    setIsLoading(true);

    // Try to log the user in.
    try {
      // Send email and password to the backend.
      const response = await axios.post(`${API_URL}/auth/login`, {
        // Send the email field.
        email,
        // Send the password field.
        password,
      });

      // Save the JWT token in localStorage.
      localStorage.setItem("prayersyncToken", response.data.token);

      // Save the user data in localStorage for simple frontend display.
      localStorage.setItem("prayersyncUser", JSON.stringify(response.data.user));

      // Send the user to the protected dashboard.
      navigate("/dashboard");
    } catch (error) {
      // Show the backend error message if available.
      setErrorMessage(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      // Hide the loading state after the request finishes.
      setIsLoading(false);
    }
  };

  // Return the login page UI.
  return (
    // This wrapper centers the auth card.
    <main className="min-h-screen bg-emerald-950 px-6 py-10 text-slate-900">
      {/* This container keeps the page readable. */}
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-md place-items-center">
        {/* This card contains the login form. */}
        <div className="w-full rounded-lg border border-amber-200 bg-white p-6 shadow-xl">
          {/* This label gives the page brand context. */}
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">PrayerSync</p>

          {/* This heading names the page. */}
          <h1 className="mt-2 text-3xl font-bold text-emerald-900">Login</h1>

          {/* This short text explains the action. */}
          <p className="mt-2 text-sm text-slate-600">Access your prayer-aware scheduling dashboard.</p>

          {/* This form collects login details. */}
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            {/* This label and input collect the email. */}
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input
                className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            {/* This label and input collect the password. */}
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Password
              <input
                className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {/* This button submits the login form. */}
            <button className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400" disabled={isLoading} type="submit">
              {/* This text changes while the request runs. */}
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* This error appears only when login fails. */}
          {errorMessage && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>}

          {/* This text links users to registration. */}
          <p className="mt-5 text-sm text-slate-600">
            New to PrayerSync?{" "}
            <Link className="font-semibold text-emerald-700 hover:text-emerald-900" to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

// Export Login so App.js can use it in routes.
export default Login;
