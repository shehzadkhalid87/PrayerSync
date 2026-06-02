// Import axios so this component can call the backend API.
import axios from "axios";

// Import useEffect so prayer times can load when the component first appears.
import { useEffect, useState } from "react";

// Store the backend API URL in one place.
const API_URL = "http://localhost:5001/api";

// Create an array for the five daily prayers we want to display.
const PRAYER_CARDS = [
  // Store the display details for Fajr.
  { name: "Fajr", meaning: "Dawn prayer" },
  // Store the display details for Dhuhr.
  { name: "Dhuhr", meaning: "Midday prayer" },
  // Store the display details for Asr.
  { name: "Asr", meaning: "Afternoon prayer" },
  // Store the display details for Maghrib.
  { name: "Maghrib", meaning: "Sunset prayer" },
  // Store the display details for Isha.
  { name: "Isha", meaning: "Night prayer" },
];

// Create the PrayerTimes component.
function PrayerTimes() {
  // Store the city typed by the user.
  const [city, setCity] = useState("Lahore");

  // Store the country typed by the user.
  const [country, setCountry] = useState("Pakistan");

  // Store the prayer times returned from the backend.
  const [prayerTimes, setPrayerTimes] = useState(null);

  // Store a helpful message when something goes wrong.
  const [errorMessage, setErrorMessage] = useState("");

  // Store a loading state while the API request is running.
  const [isLoading, setIsLoading] = useState(false);

  // Create a function that gets prayer times from the backend.
  const fetchPrayerTimes = async () => {
    // Show the loading state before the request starts.
    setIsLoading(true);

    // Clear any old error message.
    setErrorMessage("");

    // Try to fetch prayer times from the Node.js API.
    try {
      // Send city and country as query parameters to the backend route.
      const response = await axios.get(`${API_URL}/prayer-times`, {
        // These params become ?city=...&country=... in the request URL.
        params: {
          // Send the current city value.
          city,
          // Send the current country value.
          country,
        },
      });

      // Save the formatted prayer times in React state.
      setPrayerTimes(response.data.prayerTimes);
    } catch (error) {
      // Clear old prayer times because the latest request failed.
      setPrayerTimes(null);

      // Show the backend error message if it exists, otherwise show a fallback.
      setErrorMessage(error.response?.data?.message || "Could not load prayer times. Please try again.");
    } finally {
      // Hide the loading state after the request finishes.
      setIsLoading(false);
    }
  };

  // Load default prayer times when the component first renders.
  useEffect(() => {
    // Call the fetch function once on page load.
    fetchPrayerTimes();
    // The empty dependency array means this effect runs only once.
  }, []);

  // Run this function when the user submits the search form.
  const handleSubmit = (event) => {
    // Stop the browser from refreshing the page.
    event.preventDefault();

    // Fetch prayer times for the entered city and country.
    fetchPrayerTimes();
  };

  // Return the JSX that displays the prayer times feature.
  return (
    // This section creates a professional green and gold feature area.
    <section className="mt-10 rounded-lg border border-amber-200 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-5 text-white shadow-sm md:p-8">
      {/* This top area contains the heading and search form. */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        {/* This block introduces the prayer times feature. */}
        <div>
          {/* This small label gives the section a polished SaaS feel. */}
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Prayer Times</p>

          {/* This heading explains what the feature does. */}
          <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">Find today&apos;s key prayer times</h2>

          {/* This paragraph gives brief context without overwhelming the UI. */}
          <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50">
            Search by city and country to keep your meeting schedule aligned with daily salah times.
          </p>
        </div>

        {/* This form lets the user search by city and country. */}
        <form onSubmit={handleSubmit} className="grid gap-3 rounded-lg border border-emerald-700 bg-white/10 p-4 backdrop-blur md:grid-cols-[1fr_1fr_auto]">
          {/* This label and input collect the city. */}
          <label className="grid gap-2 text-sm font-medium text-emerald-50">
            City
            <input
              className="rounded-md border border-emerald-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300"
              placeholder="Lahore"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              required
            />
          </label>

          {/* This label and input collect the country. */}
          <label className="grid gap-2 text-sm font-medium text-emerald-50">
            Country
            <input
              className="rounded-md border border-emerald-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300"
              placeholder="Pakistan"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              required
            />
          </label>

          {/* This button submits the search form. */}
          <button
            className="self-end rounded-md bg-amber-400 px-5 py-2 font-semibold text-emerald-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={isLoading}
            type="submit"
          >
            {/* This text changes while the request is loading. */}
            {isLoading ? "Loading..." : "Search"}
          </button>
        </form>
      </div>

      {/* This message appears when an API error happens. */}
      {errorMessage && <p className="mt-5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">{errorMessage}</p>}

      {/* This grid displays the five prayer cards after data loads. */}
      {prayerTimes && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Loop over the five prayer names and create one card for each. */}
          {PRAYER_CARDS.map((prayer) => (
            // Use the prayer name as the unique key for this card.
            <article key={prayer.name} className="rounded-lg border border-amber-200 bg-white p-4 text-slate-900 shadow-sm">
              {/* Show the prayer name in green. */}
              <h3 className="text-lg font-bold text-emerald-800">{prayer.name}</h3>

              {/* Show the short meaning for a warmer design. */}
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-amber-700">{prayer.meaning}</p>

              {/* Show the formatted 12-hour prayer time. */}
              <p className="mt-4 text-2xl font-bold text-slate-950">{prayerTimes[prayer.name]}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// Export the component so App.js can import it.
export default PrayerTimes;
