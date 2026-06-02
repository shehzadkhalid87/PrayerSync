// Import axios so the page can call the backend register API.
import axios from "axios";

// Import useState so the form can remember input values and messages.
import { useState } from "react";

// Import Link and useNavigate from React Router.
import { Link, useNavigate } from "react-router-dom";

// Store the backend API URL in one place.
const API_URL = "http://localhost:5001/api";

// Store city dropdown options.
const CITY_OPTIONS = ["Lahore", "Karachi", "Islamabad", "New York", "London", "Dubai"];

// Store country dropdown options.
const COUNTRY_OPTIONS = ["Pakistan", "United States", "United Kingdom", "United Arab Emirates", "Saudi Arabia"];

// Create the Register page component.
function Register() {
  // Store the name typed by the user.
  const [name, setName] = useState("");

  // Store the email typed by the user.
  const [email, setEmail] = useState("");

  // Store the password typed by the user.
  const [password, setPassword] = useState("");

  // Store the selected city.
  const [city, setCity] = useState("Lahore");

  // Store the selected country.
  const [country, setCountry] = useState("Pakistan");

  // Store form error messages.
  const [errorMessage, setErrorMessage] = useState("");

  // Store whether the register request is running.
  const [isLoading, setIsLoading] = useState(false);

  // Create a navigation function for redirects.
  const navigate = useNavigate();

  // Run this function when the register form is submitted.
  const handleSubmit = async (event) => {
    // Stop the browser from refreshing the page.
    event.preventDefault();

    // Clear any old error message.
    setErrorMessage("");

    // Show the loading state.
    setIsLoading(true);

    // Try to register the user.
    try {
      // Send registration details to the backend.
      const response = await axios.post(`${API_URL}/auth/register`, {
        // Send the name field.
        name,
        // Send the email field.
        email,
        // Send the password field.
        password,
        // Send the selected city.
        city,
        // Send the selected country.
        country,
      });

      // Save the JWT token in localStorage.
      localStorage.setItem("prayersyncToken", response.data.token);

      // Save the user data in localStorage for simple frontend display.
      localStorage.setItem("prayersyncUser", JSON.stringify(response.data.user));

      // Send the user to the protected dashboard.
      navigate("/dashboard");
    } catch (error) {
      // Show the backend error message if available.
      setErrorMessage(error.response?.data?.message || error.message || "Registration failed. Please try again.");
    } finally {
      // Hide the loading state after the request finishes.
      setIsLoading(false);
    }
  };

  // Return the register page UI.
  return (
    // This wrapper centers the auth card.
    <main className="min-h-screen bg-emerald-950 px-6 py-10 text-slate-900">
      {/* This container keeps the page readable. */}
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-lg place-items-center">
        {/* This card contains the register form. */}
        <div className="w-full rounded-lg border border-amber-200 bg-white p-6 shadow-xl">
          {/* This label gives the page brand context. */}
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">PrayerSync</p>

          {/* This heading names the page. */}
          <h1 className="mt-2 text-3xl font-bold text-emerald-900">Register</h1>

          {/* This short text explains the action. */}
          <p className="mt-2 text-sm text-slate-600">Create your prayer-aware scheduling account.</p>

          {/* This form collects registration details. */}
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            {/* This label and input collect the name. */}
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Name
              <input
                className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>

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

            {/* This grid places city and country dropdowns side by side on desktop. */}
            <div className="grid gap-4 md:grid-cols-2">
              {/* This label and select collect the city. */}
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                City
                <select className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={city} onChange={(event) => setCity(event.target.value)}>
                  {/* Render each city option. */}
                  {CITY_OPTIONS.map((cityOption) => (
                    // Use the city name as the option key.
                    <option key={cityOption} value={cityOption}>
                      {/* Show the city name. */}
                      {cityOption}
                    </option>
                  ))}
                </select>
              </label>

              {/* This label and select collect the country. */}
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Country
                <select className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={country} onChange={(event) => setCountry(event.target.value)}>
                  {/* Render each country option. */}
                  {COUNTRY_OPTIONS.map((countryOption) => (
                    // Use the country name as the option key.
                    <option key={countryOption} value={countryOption}>
                      {/* Show the country name. */}
                      {countryOption}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* This button submits the register form. */}
            <button className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400" disabled={isLoading} type="submit">
              {/* This text changes while the request runs. */}
              {isLoading ? "Creating account..." : "Register"}
            </button>
          </form>

          {/* This error appears only when registration fails. */}
          {errorMessage && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>}

          {/* This text links users to login. */}
          <p className="mt-5 text-sm text-slate-600">
            Already have an account?{" "}
            <Link className="font-semibold text-emerald-700 hover:text-emerald-900" to="/login">
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

// Export Register so App.js can use it in routes.
export default Register;
