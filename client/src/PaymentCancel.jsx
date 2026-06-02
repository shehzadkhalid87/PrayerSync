// Import Link so users can go back to pricing.
import { Link } from "react-router-dom";

// Create the payment cancel page component.
function PaymentCancel() {
  // Return the cancel page UI.
  return (
    // This wrapper centers the cancel card.
    <main className="grid min-h-screen place-items-center bg-slate-50 px-6 py-10 text-slate-900">
      {/* This card explains that checkout was canceled. */}
      <section className="w-full max-w-lg rounded-lg border border-amber-200 bg-white p-6 text-center shadow-xl">
        {/* This small label gives context. */}
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Checkout canceled</p>

        {/* This heading confirms the cancellation. */}
        <h1 className="mt-3 text-3xl font-bold text-emerald-900">No payment was made</h1>

        {/* This paragraph reassures the user. */}
        <p className="mt-3 text-sm leading-6 text-slate-600">You can return to pricing whenever you are ready to choose a PrayerSync plan.</p>

        {/* This link returns to pricing. */}
        <Link className="mt-6 inline-flex rounded-md bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800" to="/pricing">
          Back to Pricing
        </Link>
      </section>
    </main>
  );
}

// Export PaymentCancel so App.js can use it.
export default PaymentCancel;
