// Import Link so users can return to the dashboard.
import { Link } from "react-router-dom";

// Create the payment success page component.
function PaymentSuccess() {
  // Return the success page UI.
  return (
    // This wrapper centers the success card.
    <main className="grid min-h-screen place-items-center bg-emerald-950 px-6 py-10 text-white">
      {/* This card confirms payment success. */}
      <section className="w-full max-w-lg rounded-lg border border-amber-200 bg-white p-6 text-center text-slate-900 shadow-xl">
        {/* This small label gives context. */}
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Payment successful</p>

        {/* This heading confirms the upgrade. */}
        <h1 className="mt-3 text-3xl font-bold text-emerald-900">Your plan is being activated</h1>

        {/* This paragraph explains the next step. */}
        <p className="mt-3 text-sm leading-6 text-slate-600">Stripe has confirmed your checkout. Your plan will update after the webhook reaches PrayerSync.</p>

        {/* This link returns to the protected dashboard. */}
        <Link className="mt-6 inline-flex rounded-md bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800" to="/dashboard">
          Back to Dashboard
        </Link>
      </section>
    </main>
  );
}

// Export PaymentSuccess so App.js can use it.
export default PaymentSuccess;
