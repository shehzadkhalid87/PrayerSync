// Import axios so this component can fetch prayer times from the backend.
import axios from "axios";

// Import useEffect so the component can load prayer times when it opens.
import { useEffect, useState } from "react";

// Store the backend API URL in one reusable constant.
const API_URL = "http://localhost:5001/api";

// Store the default city for this beginner version of the scheduler.
const DEFAULT_CITY = "Lahore";

// Store the default country for this beginner version of the scheduler.
const DEFAULT_COUNTRY = "Pakistan";

// Store all duration options shown in the selector.
const DURATION_OPTIONS = [
  // Add the 30 minute option.
  { label: "30 min", value: 30 },
  // Add the 1 hour option.
  { label: "1 hr", value: 60 },
  // Add the 2 hour option.
  { label: "2 hr", value: 120 },
  // Add the 3 hour option.
  { label: "3 hr", value: 180 },
];

// Store the five prayer names used for conflict checking.
const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

// Convert a time string like "09:30" or "1:25 PM" into minutes after midnight.
const convertTimeToMinutes = (time) => {
  // Check whether the time includes AM or PM.
  const hasPeriod = time.includes("AM") || time.includes("PM");

  // If there is no AM or PM, treat the value as a 24-hour time.
  if (!hasPeriod) {
    // Split the 24-hour time into hour and minute strings.
    const [hour, minute] = time.split(":");

    // Convert the hour and minute into total minutes after midnight.
    return Number(hour) * 60 + Number(minute);
  }

  // Split a 12-hour time into the clock part and period part.
  const [clock, period] = time.split(" ");

  // Split the clock part into hour and minute strings.
  const [hourText, minuteText] = clock.split(":");

  // Convert the hour text into a number.
  let hour = Number(hourText);

  // Convert 12 AM into 0 hours.
  if (period === "AM" && hour === 12) {
    // Midnight should be hour zero.
    hour = 0;
  }

  // Convert PM times, except 12 PM, into 24-hour format.
  if (period === "PM" && hour !== 12) {
    // Add 12 hours for afternoon and evening times.
    hour += 12;
  }

  // Return the total minutes after midnight.
  return hour * 60 + Number(minuteText);
};

// Convert minutes after midnight into a 12-hour display time.
const convertMinutesToDisplayTime = (minutes) => {
  // Keep the time inside a single 24-hour day.
  const safeMinutes = ((minutes % 1440) + 1440) % 1440;

  // Calculate the 24-hour clock hour.
  const hour24 = Math.floor(safeMinutes / 60);

  // Calculate the minute part.
  const minute = safeMinutes % 60;

  // Decide whether the time is AM or PM.
  const period = hour24 >= 12 ? "PM" : "AM";

  // Convert the hour into 12-hour format.
  const hour12 = hour24 % 12 || 12;

  // Add a leading zero when the minute is a single digit.
  const paddedMinute = String(minute).padStart(2, "0");

  // Return a friendly display value.
  return `${hour12}:${paddedMinute} ${period}`;
};

// Convert minutes after midnight into an input value like "09:30".
const convertMinutesToInputTime = (minutes) => {
  // Keep the time inside a single 24-hour day.
  const safeMinutes = ((minutes % 1440) + 1440) % 1440;

  // Calculate the hour part.
  const hour = Math.floor(safeMinutes / 60);

  // Calculate the minute part.
  const minute = safeMinutes % 60;

  // Add a leading zero to the hour.
  const paddedHour = String(hour).padStart(2, "0");

  // Add a leading zero to the minute.
  const paddedMinute = String(minute).padStart(2, "0");

  // Return the format required by an HTML time input.
  return `${paddedHour}:${paddedMinute}`;
};

// Convert a prayer times object into an array that is easier to check.
const buildPrayerTimeArray = (prayerTimes) => {
  // Loop over the five prayer names.
  return PRAYER_NAMES.map((name) => ({
    // Store the prayer name.
    name,
    // Store the prayer time as minutes after midnight.
    timeInMinutes: convertTimeToMinutes(prayerTimes[name]),
  }));
};

// Check if two time ranges overlap.
const doRangesOverlap = (firstStart, firstEnd, secondStart, secondEnd) => {
  // Return true when the first range starts before the second ends and ends after the second starts.
  return firstStart < secondEnd && firstEnd > secondStart;
};

// Detect whether a meeting overlaps any prayer time with a 20 minute buffer.
export const detectPrayerConflict = (meetingStartTime, duration, prayerTimesForDay) => {
  // Convert the meeting start time into minutes after midnight.
  const meetingStart = convertTimeToMinutes(meetingStartTime);

  // Calculate the meeting end time.
  const meetingEnd = meetingStart + Number(duration);

  // Look for the first prayer that overlaps this meeting.
  const conflictingPrayer = prayerTimesForDay.find((prayer) => {
    // Treat each prayer as a protected 20 minute block after the prayer starts.
    const prayerStart = prayer.timeInMinutes;

    // Calculate the end of the protected prayer block.
    const prayerEnd = prayerStart + 20;

    // Check if the meeting overlaps this protected prayer block.
    return doRangesOverlap(meetingStart, meetingEnd, prayerStart, prayerEnd);
  });

  // If a conflict exists, return true and the prayer name.
  if (conflictingPrayer) {
    // Return conflict details for the UI.
    return { hasConflict: true, prayerName: conflictingPrayer.name };
  }

  // If no conflict exists, return false.
  return { hasConflict: false, prayerName: null };
};

// Check whether a suggested meeting slot avoids all prayers.
const isSlotSafe = (slotStart, duration, prayerTimesForDay) => {
  // Convert the slot minutes into a time input string for reuse.
  const slotTime = convertMinutesToInputTime(slotStart);

  // Run the normal conflict detection function.
  const conflict = detectPrayerConflict(slotTime, duration, prayerTimesForDay);

  // Return true only when there is no conflict.
  return !conflict.hasConflict;
};

// Create three alternative meeting time suggestions.
export const suggestAlternativeTimes = (meetingStartTime, duration, prayerTimesForDay, conflictingPrayerName) => {
  // Find the prayer object that caused the conflict.
  const conflictingPrayer = prayerTimesForDay.find((prayer) => prayer.name === conflictingPrayerName);

  // Return no suggestions if the conflicting prayer cannot be found.
  if (!conflictingPrayer) {
    // Send back an empty list.
    return [];
  }

  // Convert duration into a number.
  const meetingDuration = Number(duration);

  // Create an empty list for safe suggestions.
  const suggestions = [];

  // Create possible times before and after the conflicting prayer.
  const candidateStarts = [
    // Suggest a slot before the prayer with 10 extra minutes of breathing room.
    conflictingPrayer.timeInMinutes - meetingDuration - 10,
    // Suggest a slot after the 20 minute prayer block with 10 extra minutes of breathing room.
    conflictingPrayer.timeInMinutes + 30,
    // Suggest a later slot after the prayer in case the first after-prayer slot is busy.
    conflictingPrayer.timeInMinutes + 60,
    // Suggest an earlier backup slot before the prayer.
    conflictingPrayer.timeInMinutes - meetingDuration - 40,
    // Suggest another later backup slot.
    conflictingPrayer.timeInMinutes + 90,
  ];

  // Loop over each candidate start time.
  candidateStarts.forEach((candidateStart) => {
    // Do not suggest times before 6:00 AM.
    const isAfterWorkdayStart = candidateStart >= 360;

    // Do not suggest times that end after 10:00 PM.
    const isBeforeWorkdayEnd = candidateStart + meetingDuration <= 1320;

    // Check that this candidate avoids every prayer.
    const avoidsPrayers = isSlotSafe(candidateStart, meetingDuration, prayerTimesForDay);

    // Check that we still need more suggestions.
    const needsMoreSuggestions = suggestions.length < 3;

    // Add this suggestion only if it is safe and useful.
    if (isAfterWorkdayStart && isBeforeWorkdayEnd && avoidsPrayers && needsMoreSuggestions) {
      // Add the formatted suggestion object.
      suggestions.push({
        // Store the value used by the time input.
        value: convertMinutesToInputTime(candidateStart),
        // Store the friendly display label.
        label: convertMinutesToDisplayTime(candidateStart),
      });
    }
  });

  // Return up to three safe suggestions.
  return suggestions;
};

// Create the MeetingForm component.
function MeetingForm() {
  // Store the meeting title typed by the user.
  const [title, setTitle] = useState("");

  // Store the meeting date selected by the user.
  const [date, setDate] = useState("");

  // Store the meeting start time selected by the user.
  const [startTime, setStartTime] = useState("");

  // Store the selected meeting duration.
  const [duration, setDuration] = useState(30);

  // Store the attendee email addresses typed by the user.
  const [attendees, setAttendees] = useState("");

  // Store today's prayer times from the backend.
  const [prayerTimes, setPrayerTimes] = useState(null);

  // Store the current success or warning message.
  const [message, setMessage] = useState("");

  // Store the conflicting prayer name.
  const [conflictingPrayer, setConflictingPrayer] = useState("");

  // Store suggested alternative time slots.
  const [suggestions, setSuggestions] = useState([]);

  // Store whether the suggestion popup is visible.
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Store whether prayer times are loading.
  const [isLoadingPrayers, setIsLoadingPrayers] = useState(false);

  // Fetch prayer times when the form first loads.
  useEffect(() => {
    // Create an async function inside the effect.
    const fetchPrayerTimes = async () => {
      // Show that prayer times are loading.
      setIsLoadingPrayers(true);

      // Try to load prayer times from the backend.
      try {
        // Call the PrayerSync prayer times API.
        const response = await axios.get(`${API_URL}/prayer-times`, {
          // Send the default location to the backend.
          params: {
            // Send the default city.
            city: DEFAULT_CITY,
            // Send the default country.
            country: DEFAULT_COUNTRY,
          },
        });

        // Save the formatted prayer times object.
        setPrayerTimes(response.data.prayerTimes);
      } catch (error) {
        // Show a clear fallback message when prayer times fail to load.
        setMessage("Prayer times could not be loaded, so conflicts cannot be checked yet.");
      } finally {
        // Hide the prayer loading state.
        setIsLoadingPrayers(false);
      }
    };

    // Run the prayer time loading function.
    fetchPrayerTimes();
    // Use an empty dependency array so this runs once.
  }, []);

  // Handle the meeting form submission.
  const handleSubmit = (event) => {
    // Stop the browser from refreshing.
    event.preventDefault();

    // Clear any old message.
    setMessage("");

    // Do not continue if prayer times are not loaded.
    if (!prayerTimes) {
      // Show a helpful message to the user.
      setMessage("Please wait for prayer times to load before checking a meeting.");

      // Stop this function.
      return;
    }

    // Convert prayer times into an array for the conflict function.
    const prayerTimesForDay = buildPrayerTimeArray(prayerTimes);

    // Check whether this meeting conflicts with prayer time.
    const conflict = detectPrayerConflict(startTime, duration, prayerTimesForDay);

    // If a conflict exists, show suggestions.
    if (conflict.hasConflict) {
      // Save the prayer name that caused the conflict.
      setConflictingPrayer(conflict.prayerName);

      // Generate safe alternative time slots.
      setSuggestions(suggestAlternativeTimes(startTime, duration, prayerTimesForDay, conflict.prayerName));

      // Open the modal popup.
      setIsModalOpen(true);

      // Stop the normal booking success flow.
      return;
    }

    // Show success when the meeting avoids prayer times.
    setMessage("No prayer conflict found. This meeting time is ready to book.");
  };

  // Book a suggested time from the modal.
  const bookSuggestedTime = (suggestion) => {
    // Put the selected suggestion into the start time picker.
    setStartTime(suggestion.value);

    // Close the modal popup.
    setIsModalOpen(false);

    // Show a success message with the selected time.
    setMessage(`Meeting updated to ${suggestion.label}. This time avoids all prayer conflicts.`);
  };

  // Return the meeting scheduler UI.
  return (
    // This wrapper creates a clean professional scheduling panel.
    <section className="mt-8 rounded-lg border border-emerald-100 bg-white p-5 shadow-sm md:p-6">
      {/* This header introduces the scheduler. */}
      <div className="border-b border-emerald-100 pb-4">
        {/* This small label gives the section context. */}
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Meeting Scheduler</p>

        {/* This heading names the feature. */}
        <h2 className="mt-1 text-2xl font-bold text-emerald-900">Schedule around prayer times</h2>

        {/* This text explains the default location used by the beginner version. */}
        <p className="mt-2 text-sm text-slate-600">
          Conflicts are checked against today&apos;s prayer times for {DEFAULT_CITY}, {DEFAULT_COUNTRY}.
        </p>
      </div>

      {/* This form collects meeting details. */}
      <form onSubmit={handleSubmit} className="mt-5 grid gap-5">
        {/* This label and input collect the meeting title. */}
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Meeting title
          <input
            className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            placeholder="Client planning call"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>

        {/* This grid keeps date, time, and duration responsive. */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* This label and input collect the meeting date. */}
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Date
            <input
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>

          {/* This label and input collect the start time. */}
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Start time
            <input
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              type="time"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
              required
            />
          </label>

          {/* This label and select collect the meeting duration. */}
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Duration
            <select
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            >
              {/* Render each duration option. */}
              {DURATION_OPTIONS.map((option) => (
                // Use the numeric duration as the unique key.
                <option key={option.value} value={option.value}>
                  {/* Show the friendly option label. */}
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* This label and input collect attendee emails. */}
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Attendees email
          <input
            className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            placeholder="founder@example.com, team@example.com"
            value={attendees}
            onChange={(event) => setAttendees(event.target.value)}
            required
          />
        </label>

        {/* This button submits the meeting for conflict checking. */}
        <button
          className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={isLoadingPrayers}
          type="submit"
        >
          {/* This text changes while prayer times are loading. */}
          {isLoadingPrayers ? "Loading prayer times..." : "Check and Schedule"}
        </button>

        {/* This message area appears after checking the meeting. */}
        {message && <p className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-900">{message}</p>}
      </form>

      {/* This modal appears only when a prayer conflict is found. */}
      {isModalOpen && (
        // This fixed overlay dims the page behind the popup.
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 px-4 py-6">
          {/* This panel contains the conflict details and suggestions. */}
          <div className="w-full max-w-lg rounded-lg border border-amber-200 bg-white p-5 shadow-xl md:p-6">
            {/* This heading explains the conflict. */}
            <h3 className="text-xl font-bold text-emerald-900">Prayer conflict found</h3>

            {/* This paragraph names the conflicting prayer. */}
            <p className="mt-2 text-sm text-slate-600">
              This meeting overlaps the 20 minute buffer for {conflictingPrayer}. Choose a better time below.
            </p>

            {/* This list displays the suggested time slots. */}
            <div className="mt-5 grid gap-3">
              {/* Render suggestions when at least one safe slot exists. */}
              {suggestions.length > 0 ? (
                // Loop over the safe suggestions.
                suggestions.map((suggestion) => (
                  // Use the time value as the unique key.
                  <div key={suggestion.value} className="flex flex-col gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* Show the suggested time. */}
                    <p className="font-semibold text-emerald-950">{suggestion.label}</p>

                    {/* Let the user choose this time. */}
                    <button
                      className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                      onClick={() => bookSuggestedTime(suggestion)}
                      type="button"
                    >
                      Book This Time
                    </button>
                  </div>
                ))
              ) : (
                // Show a fallback if no safe slot was generated.
                <p className="rounded-md bg-amber-50 p-4 text-sm text-amber-800">
                  No safe alternatives were found during the normal scheduling window.
                </p>
              )}
            </div>

            {/* This footer contains the close button. */}
            <div className="mt-5 flex justify-end">
              {/* This button closes the modal without changing the meeting time. */}
              <button
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => setIsModalOpen(false)}
                type="button"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Export MeetingForm so App.js can render it.
export default MeetingForm;
