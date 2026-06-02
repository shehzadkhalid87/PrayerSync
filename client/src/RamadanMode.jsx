// Import axios so this component can call the backend Ramadan API.
import axios from "axios";

// Import React hooks for loading data and updating the countdown.
import { useEffect, useState } from "react";

// Store the backend API URL.
const API_URL = "http://localhost:5001/api";

// Convert HH:mm into a Date object for today.
const buildTodayTime = (time) => {
  // Split the time into hour and minute text.
  const [hour, minute] = time.split(":");

  // Create a date for now.
  const date = new Date();

  // Set the date to the requested time.
  date.setHours(Number(hour), Number(minute), 0, 0);

  // Return the date object.
  return date;
};

// Format milliseconds into a readable countdown.
const formatCountdown = (milliseconds) => {
  // Stop negative values from showing.
  const safeMilliseconds = Math.max(milliseconds, 0);

  // Convert milliseconds into total seconds.
  const totalSeconds = Math.floor(safeMilliseconds / 1000);

  // Calculate hours.
  const hours = Math.floor(totalSeconds / 3600);

  // Calculate minutes.
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  // Calculate seconds.
  const seconds = totalSeconds % 60;

  // Return a padded countdown string.
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

// Create the RamadanMode component.
function RamadanMode() {
  // Store Ramadan status data from the backend.
  const [status, setStatus] = useState(null);

  // Store Ramadan calendar data from the backend.
  const [calendarDays, setCalendarDays] = useState([]);

  // Store the Iftar countdown text.
  const [iftarCountdown, setIftarCountdown] = useState("00:00:00");

  // Store loading state.
  const [isLoading, setIsLoading] = useState(true);

  // Store error messages.
  const [errorMessage, setErrorMessage] = useState("");

  // Load Ramadan status and calendar when the component opens.
  useEffect(() => {
    // Create an async function for API calls.
    const loadRamadanMode = async () => {
      // Show the loading state.
      setIsLoading(true);

      // Clear old errors.
      setErrorMessage("");

      // Try to load Ramadan data.
      try {
        // Fetch today's Ramadan mode status.
        const statusResponse = await axios.get(`${API_URL}/ramadan/status`, {
          // Send default location values.
          params: {
            // Send city.
            city: "Lahore",
            // Send country.
            country: "Pakistan",
          },
        });

        // Fetch the Ramadan calendar.
        const calendarResponse = await axios.get(`${API_URL}/ramadan/calendar`, {
          // Send default location values.
          params: {
            // Send city.
            city: "Lahore",
            // Send country.
            country: "Pakistan",
          },
        });

        // Save status data.
        setStatus(statusResponse.data);

        // Save calendar days.
        setCalendarDays(calendarResponse.data.days);
      } catch (error) {
        // Show a friendly error if loading fails.
        setErrorMessage(error.response?.data?.message || "Could not load Ramadan Mode.");
      } finally {
        // Hide the loading state.
        setIsLoading(false);
      }
    };

    // Run the loading function.
    loadRamadanMode();
  }, []);

  // Update the Iftar countdown every second.
  useEffect(() => {
    // Stop if status data has not loaded yet.
    if (!status?.iftarTime) {
      // Return nothing when there is no Iftar time.
      return undefined;
    }

    // Create the interval timer.
    const timer = setInterval(() => {
      // Build today's Iftar date.
      const iftarDate = buildTodayTime(status.iftarTime);

      // Calculate time until Iftar.
      const remaining = iftarDate.getTime() - Date.now();

      // Save the formatted countdown.
      setIftarCountdown(formatCountdown(remaining));
    }, 1000);

    // Clear the timer when the component unmounts.
    return () => clearInterval(timer);
  }, [status]);

  // Do not show a large panel while loading.
  if (isLoading) {
    // Return a compact loading state.
    return <section className="mt-8 rounded-lg border border-emerald-100 bg-white p-5 text-sm text-slate-600 shadow-sm">Loading Ramadan Mode...</section>;
  }

  // Show an error panel if the backend failed.
  if (errorMessage) {
    // Return a readable error message.
    return <section className="mt-8 rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">{errorMessage}</section>;
  }

  // Return the Ramadan Mode UI.
  return (
    // This section wraps the full Ramadan feature.
    <section className="mt-8 overflow-hidden rounded-lg border border-amber-200 bg-white shadow-sm">
      {/* This banner celebrates active Ramadan Mode. */}
      <div className="bg-[#1B5E20] p-5 text-white md:p-6">
        {/* This row keeps the crescent and text aligned. */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* This block contains the crescent icon and banner text. */}
          <div className="flex items-center gap-4">
            {/* This div creates a crescent icon using CSS circles. */}
            <div className="relative h-12 w-12 shrink-0 rounded-full bg-[#FFD700]">
              {/* This inner circle cuts out the crescent shape. */}
              <div className="absolute left-4 top-0 h-12 w-12 rounded-full bg-[#1B5E20]" />
            </div>

            {/* This text announces Ramadan Mode. */}
            <div>
              {/* This heading is the requested banner copy. */}
              <h2 className="text-2xl font-bold">Ramadan Mubarak! Ramadan Mode is Active</h2>

              {/* This line shows Hijri details from the API. */}
              <p className="mt-1 text-sm text-emerald-50">
                Hijri date: {status.hijri.hijriDay} {status.hijri.hijriMonth} {status.hijri.hijriYear}
              </p>
            </div>
          </div>

          {/* This badge shows whether the API detected Ramadan. */}
          <span className="w-fit rounded-full bg-[#FFD700] px-4 py-2 text-sm font-bold text-[#1B5E20]">
            {status.isRamadan ? "Auto-detected Ramadan" : "Preview Mode"}
          </span>
        </div>
      </div>

      {/* This content area contains reminders and calendar. */}
      <div className="grid gap-6 p-5 md:p-6">
        {/* This grid displays Ramadan reminder cards. */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* This card shows Suhoor reminder information. */}
          <article className="rounded-lg border border-emerald-100 bg-emerald-50 p-4">
            {/* This card title names the reminder. */}
            <h3 className="font-bold text-[#1B5E20]">Suhoor reminder</h3>

            {/* This card text explains when reminders happen. */}
            <p className="mt-2 text-sm text-slate-600">Reminder is prepared 1 hour before Suhoor ends.</p>

            {/* This card shows today's Suhoor block. */}
            <p className="mt-3 text-sm font-semibold text-slate-900">
              {status.displayBlocks.find((block) => block.name === "Suhoor")?.start} - {status.displayBlocks.find((block) => block.name === "Suhoor")?.end}
            </p>
          </article>

          {/* This card shows the Iftar countdown. */}
          <article className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            {/* This card title names the countdown. */}
            <h3 className="font-bold text-amber-800">Iftar countdown</h3>

            {/* This large text shows the countdown. */}
            <p className="mt-2 text-3xl font-bold text-slate-950">{iftarCountdown}</p>

            {/* This warning is requested by the feature. */}
            <p className="mt-2 text-sm font-semibold text-red-700">No meetings during Iftar.</p>
          </article>

          {/* This card shows Taraweeh block information. */}
          <article className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            {/* This card title names Taraweeh. */}
            <h3 className="font-bold text-blue-900">Taraweeh prayer</h3>

            {/* This card text explains the blocked time. */}
            <p className="mt-2 text-sm text-slate-600">PrayerSync blocks 1 hour after Isha during Ramadan Mode.</p>

            {/* This card shows today's Taraweeh block. */}
            <p className="mt-3 text-sm font-semibold text-slate-900">
              {status.displayBlocks.find((block) => block.name === "Taraweeh")?.start} - {status.displayBlocks.find((block) => block.name === "Taraweeh")?.end}
            </p>
          </article>
        </div>

        {/* This calendar shows special Ramadan times. */}
        <div>
          {/* This heading names the Ramadan calendar view. */}
          <h3 className="text-xl font-bold text-emerald-900">Ramadan calendar view</h3>

          {/* This grid lists the next 30 days. */}
          <div className="mt-4 grid max-h-[520px] gap-4 overflow-y-auto pr-1 md:grid-cols-2">
            {/* Render each calendar day. */}
            {calendarDays.map((day) => (
              // Use the Gregorian date as the key.
              <article className={`rounded-lg border p-4 ${day.isRamadan ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`} key={day.date}>
                {/* This row shows the date and status. */}
                <div className="flex items-start justify-between gap-3">
                  {/* This block shows date details. */}
                  <div>
                    {/* This text shows Gregorian date. */}
                    <p className="font-bold text-slate-950">{day.date}</p>

                    {/* This text shows Hijri date. */}
                    <p className="mt-1 text-xs text-slate-600">
                      {day.hijri.hijriDay} {day.hijri.hijriMonth} {day.hijri.hijriYear}
                    </p>
                  </div>

                  {/* This badge marks Ramadan days. */}
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${day.isRamadan ? "bg-[#1B5E20] text-white" : "bg-slate-200 text-slate-700"}`}>
                    {day.isRamadan ? "Ramadan" : "Normal"}
                  </span>
                </div>

                {/* This list shows special times. */}
                <div className="mt-4 grid gap-2">
                  {/* Render each special block. */}
                  {day.blocks.map((block) => (
                    // Use the block name as the key.
                    <div className="rounded-md bg-white p-3 text-sm shadow-sm" key={block.name}>
                      {/* This text shows block name and time. */}
                      <p className="font-semibold text-[#1B5E20]">
                        {block.name}: {block.start} - {block.end}
                      </p>

                      {/* This text shows the warning label. */}
                      <p className="mt-1 text-xs text-slate-600">{block.label}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Export RamadanMode so App.js can render it.
export default RamadanMode;
