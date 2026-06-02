// Import axios so this page can call the backend payment API.
import axios from "axios";

// Import useState so the page can show loading and error states.
import { useState } from "react";

// Import Link so users can navigate without refreshing the page.
import { Link } from "react-router-dom";

// Store the backend API URL in one place.
const API_URL = "http://localhost:5001/api";

// Store pricing plan details for the UI.
const PLANS = [
  // Define the free plan card.
  {
    // Store the backend plan id.
    id: "free",
    // Store the plan name.
    name: "FREE",
    // Store the plan price.
    price: "$0",
    // Store the billing label.
    billing: "/month",
    // Store the short description.
    description: "Limited features for exploring PrayerSync.",
    // Store the card style.
    cardClass: "border-slate-200 bg-white text-slate-900",
    // Store the button style.
    buttonClass: "bg-slate-900 text-white hover:bg-slate-800",
    // Store plan features.
    features: ["Basic prayer time lookup", "Limited meeting checks", "Single user workspace"],
  },
  // Define the pro plan card.
  {
    // Store the backend plan id.
    id: "pro",
    // Store the plan name.
    name: "PRO",
    // Store the plan price.
    price: "$9.99",
    // Store the billing label.
    billing: "/month",
    // Store the short description.
    description: "Full scheduling features for business owners.",
    // Store the card style.
    cardClass: "border-emerald-300 bg-emerald-800 text-white",
    // Store the button style.
    buttonClass: "bg-amber-400 text-emerald-950 hover:bg-amber-300",
    // Mark this plan as recommended.
    popular: true,
    // Store plan features.
    features: ["Unlimited conflict checks", "Smart time suggestions", "WhatsApp reminders"],
  },
  // Define the business plan card.
  {
    // Store the backend plan id.
    id: "business",
    // Store the plan name.
    name: "BUSINESS",
    // Store the plan price.
    price: "$29.99",
    // Store the billing label.
    billing: "/month",
    // Store the short description.
    description: "Team-ready scheduling for growing companies.",
    // Store the card style.
    cardClass: "border-amber-300 bg-amber-300 text-emerald-950",
    // Store the button style.
    buttonClass: "bg-emerald-900 text-white hover:bg-emerald-800",
    // Store plan features.
    features: ["Team features", "Business calendar view", "Priority notification support"],
  },
];

// Create the Pricing page component.
function Pricing() {
  // Store which plan is currently loading.
  const [loadingPlan, setLoadingPlan] = useState("");

  // Store payment error messages.
  const [errorMessage, setErrorMessage] = useState("");

  // Start Stripe checkout for a selected plan.
  const handleGetStarted = async (planId) => {
    // Read the JWT token from localStorage.
    const token = localStorage.getItem("prayersyncToken");

    // If no token exists, show a helpful message.
    if (!token) {
      // Show the user that login is required.
      setErrorMessage("Please login or register before choosing a plan.");

      // Stop this function.
      return;
    }

    // Clear old error messages.
    setErrorMessage("");

    // Show loading for this plan.
    setLoadingPlan(planId);

    // Try to create a Stripe checkout session.
    try {
      // Call the backend checkout route.
      const response = await axios.post(
        // Send the request to the payment endpoint.
        `${API_URL}/payment/create-checkout`,
        // Send the selected plan.
        { plan: planId },
        // Send the JWT token in the Authorization header.
        {
          // Add request headers.
          headers: {
            // Send the bearer token to the protected backend route.
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Redirect the browser to Stripe Checkout or dashboard for free plan.
      window.location.href = response.data.url;
    } catch (error) {
      // Show the backend error message when available.
      setErrorMessage(error.response?.data?.message || "Could not start checkout. Please try again.");
    } finally {
      // Clear the loading state.
      setLoadingPlan("");
    }
  };

  // Return the pricing page UI.
  return (
    // This wrapper creates a professional green and gold pricing page.
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      {/* This section keeps the pricing content centered. */}
      <section className="mx-auto max-w-6xl">
        {/* This top row includes navigation back to the app. */}
        <div className="flex items-center justify-between">
          {/* This link returns to the landing page. */}
          <Link className="text-sm font-semibold text-emerald-800 hover:text-emerald-950" to="/">
            PrayerSync
          </Link>

          {/* This link returns to the dashboard. */}
          <Link className="rounded-md border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50" to="/dashboard">
            Dashboard
          </Link>
        </div>

        {/* This header introduces pricing. */}
        <div className="mx-auto mt-12 max-w-3xl text-center">
          {/* This label gives context. */}
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Pricing</p>

          {/* This heading names the offer. */}
          <h1 className="mt-3 text-4xl font-bold text-emerald-900 md:text-5xl">Choose your PrayerSync plan</h1>

          {/* This paragraph explains the pricing. */}
          <p className="mt-4 text-lg text-slate-600">Start free, then upgrade when your scheduling workflow needs more power.</p>
        </div>

        {/* This error message appears when checkout fails. */}
        {errorMessage && <p className="mx-auto mt-6 max-w-2xl rounded-md bg-red-50 p-4 text-center text-sm text-red-700">{errorMessage}</p>}

        {/* This grid displays the three pricing cards. */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Render each pricing plan card. */}
          {PLANS.map((plan) => (
            // Use the plan id as the unique key.
            <article key={plan.id} className={`relative rounded-lg border p-6 shadow-sm ${plan.cardClass}`}>
              {/* Show the popular badge only on the pro plan. */}
              {plan.popular && <span className="absolute right-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-950">Most popular</span>}

              {/* Show the plan name. */}
              <h2 className="text-2xl font-bold">{plan.name}</h2>

              {/* Show the price row. */}
              <div className="mt-5 flex items-end gap-1">
                {/* Show the price. */}
                <span className="text-4xl font-bold">{plan.price}</span>

                {/* Show the billing cycle. */}
                <span className="pb-1 text-sm opacity-80">{plan.billing}</span>
              </div>

              {/* Show the plan description. */}
              <p className="mt-4 text-sm opacity-85">{plan.description}</p>

              {/* Show the feature list. */}
              <ul className="mt-6 grid gap-3 text-sm">
                {/* Render each feature. */}
                {plan.features.map((feature) => (
                  // Use the feature text as the key.
                  <li key={feature} className="flex gap-2">
                    {/* Show a simple ASCII check label. */}
                    <span className="font-bold">OK</span>

                    {/* Show the feature text. */}
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* This button starts checkout. */}
              <button className={`mt-8 w-full rounded-md px-4 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${plan.buttonClass}`} disabled={Boolean(loadingPlan)} onClick={() => handleGetStarted(plan.id)} type="button">
                {/* Change the button text while checkout is loading. */}
                {loadingPlan === plan.id ? "Starting..." : "Get Started"}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

// Export Pricing so App.js can use it.
export default Pricing;
