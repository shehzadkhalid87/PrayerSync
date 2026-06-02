// Import Stripe so the backend can create checkout sessions and manage subscriptions.
import Stripe from "stripe";

// Import the User model so payments can update user subscription plans.
import User from "../models/User.js";

// Create the Stripe client using the secret key from the .env file.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_missing");

// Check whether Stripe has a real-looking secret key.
const isStripeConfigured = process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.startsWith("sk_") && process.env.STRIPE_SECRET_KEY !== "sk_test_your_stripe_secret_key";

// Store the frontend URL so Stripe can redirect users back to React.
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Store Stripe plan details in one beginner-friendly object.
const PLANS = {
  // Define the free plan.
  free: {
    // Store the plan name.
    name: "FREE",
    // Store the app plan value.
    plan: "free",
    // Store the price in cents.
    amount: 0,
  },
  // Define the pro plan.
  pro: {
    // Store the plan name.
    name: "PRO",
    // Store the app plan value.
    plan: "pro",
    // Store the price in cents.
    amount: 999,
  },
  // Define the business plan.
  business: {
    // Store the plan name.
    name: "BUSINESS",
    // Store the app plan value.
    plan: "business",
    // Store the price in cents.
    amount: 2999,
  },
};

// Update a user's subscription plan safely.
const updateUserPlan = async ({ userId, plan, stripeCustomerId, stripeSubscriptionId }) => {
  // Find the user by id and update payment fields.
  return User.findByIdAndUpdate(
    // Use the user id from metadata or the request.
    userId,
    // Set the updated subscription data.
    {
      // Store the active subscription plan.
      subscriptionPlan: plan,
      // Store the Stripe customer id when available.
      stripeCustomerId,
      // Store the Stripe subscription id when available.
      stripeSubscriptionId,
    },
    // Return the updated user document.
    { new: true }
  ).select("-password");
};

// Create a checkout session for POST /api/payment/create-checkout.
export const createCheckoutSession = async (req, res) => {
  // Read the selected plan from the request body.
  const { plan } = req.body;

  // Find the selected plan details.
  const selectedPlan = PLANS[plan];

  // Return an error when the plan does not exist.
  if (!selectedPlan) {
    // Send a bad request response for invalid plans.
    return res.status(400).json({ message: "Invalid subscription plan." });
  }

  // Handle the free plan without sending the user to Stripe.
  if (selectedPlan.plan === "free") {
    // Update the logged-in user to the free plan.
    const user = await updateUserPlan({
      // Use the logged-in user id from auth middleware.
      userId: req.user._id,
      // Set the free plan.
      plan: "free",
      // Clear Stripe customer id for free plan.
      stripeCustomerId: "",
      // Clear Stripe subscription id for free plan.
      stripeSubscriptionId: "",
    });

    // Return the updated user and dashboard redirect.
    return res.json({ url: `${CLIENT_URL}/dashboard`, user });
  }

  // Check that Stripe has a real secret key.
  if (!isStripeConfigured) {
    // Return a setup error when Stripe is not configured.
    return res.status(500).json({ message: "Stripe is not configured. Add STRIPE_SECRET_KEY to server/.env." });
  }

  // Try to create a Stripe checkout session.
  try {
    // Create the Stripe checkout session.
    const session = await stripe.checkout.sessions.create({
      // Use subscription mode for monthly plans.
      mode: "subscription",
      // Allow payment by card.
      payment_method_types: ["card"],
      // Use the logged-in user's email in Stripe Checkout.
      customer_email: req.user.email,
      // Send the success page URL.
      success_url: `${CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      // Send the cancel page URL.
      cancel_url: `${CLIENT_URL}/payment-cancel`,
      // Store app-specific data so the webhook can update MongoDB.
      metadata: {
        // Store the user id.
        userId: String(req.user._id),
        // Store the selected plan.
        plan: selectedPlan.plan,
      },
      // Store metadata on the subscription object too.
      subscription_data: {
        // Store app-specific data on the Stripe subscription.
        metadata: {
          // Store the user id.
          userId: String(req.user._id),
          // Store the selected plan.
          plan: selectedPlan.plan,
        },
      },
      // Define the subscription line item.
      line_items: [
        {
          // Define the price data inline for a beginner-friendly setup.
          price_data: {
            // Use USD for plan pricing.
            currency: "usd",
            // Define product details shown in Stripe Checkout.
            product_data: {
              // Show the PrayerSync plan name.
              name: `PrayerSync ${selectedPlan.name} Plan`,
            },
            // Set monthly recurring billing.
            recurring: {
              // Bill every month.
              interval: "month",
            },
            // Set the price in cents.
            unit_amount: selectedPlan.amount,
          },
          // Subscribe to one plan quantity.
          quantity: 1,
        },
      ],
    });

    // Return the Stripe Checkout URL to the frontend.
    return res.json({ url: session.url });
  } catch (error) {
    // Log the Stripe error for backend debugging.
    console.error(error.message);

    // Return a friendly payment error.
    return res.status(500).json({ message: "Could not create Stripe checkout session." });
  }
};

// Handle Stripe webhook events for POST /api/payment/webhook.
export const handleStripeWebhook = async (req, res) => {
  // Read the Stripe signature header.
  const signature = req.headers["stripe-signature"];

  // Create a variable for the verified event.
  let event;

  // Try to verify the webhook signature.
  try {
    // Build and verify the Stripe webhook event.
    event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    // Return an error if verification fails.
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  // Handle completed checkout sessions.
  if (event.type === "checkout.session.completed") {
    // Read the checkout session object.
    const session = event.data.object;

    // Read the user id from metadata.
    const userId = session.metadata.userId;

    // Read the selected plan from metadata.
    const plan = session.metadata.plan;

    // Update the user plan in MongoDB.
    await updateUserPlan({
      // Use the metadata user id.
      userId,
      // Use the metadata plan.
      plan,
      // Store the Stripe customer id.
      stripeCustomerId: session.customer,
      // Store the Stripe subscription id.
      stripeSubscriptionId: session.subscription,
    });
  }

  // Handle subscription cancellation from Stripe.
  if (event.type === "customer.subscription.deleted") {
    // Read the subscription object.
    const subscription = event.data.object;

    // Read the user id from subscription metadata.
    const userId = subscription.metadata.userId;

    // Downgrade the user to the free plan.
    if (userId) {
      // Update the user in MongoDB.
      await updateUserPlan({
        // Use the metadata user id.
        userId,
        // Downgrade to free.
        plan: "free",
        // Keep the customer id for future billing history.
        stripeCustomerId: subscription.customer,
        // Clear the subscription id because it is canceled.
        stripeSubscriptionId: "",
      });
    }
  }

  // Return success to Stripe.
  return res.json({ received: true });
};

// Cancel the logged-in user's subscription for POST /api/payment/cancel-subscription.
export const cancelSubscription = async (req, res) => {
  // Check that the user has a Stripe subscription id.
  if (!req.user.stripeSubscriptionId) {
    // Return a bad request when there is no subscription.
    return res.status(400).json({ message: "No active paid subscription found." });
  }

  // Try to cancel the subscription in Stripe.
  try {
    // Cancel the subscription immediately in Stripe.
    await stripe.subscriptions.cancel(req.user.stripeSubscriptionId);

    // Downgrade the user to the free plan in MongoDB.
    const user = await updateUserPlan({
      // Use the logged-in user id.
      userId: req.user._id,
      // Set plan back to free.
      plan: "free",
      // Keep the customer id.
      stripeCustomerId: req.user.stripeCustomerId,
      // Clear the subscription id.
      stripeSubscriptionId: "",
    });

    // Return the updated user.
    return res.json({ message: "Subscription canceled.", user });
  } catch (error) {
    // Log the Stripe error for debugging.
    console.error(error.message);

    // Return a friendly cancellation error.
    return res.status(500).json({ message: "Could not cancel subscription." });
  }
};
