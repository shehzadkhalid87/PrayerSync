// Import axios so this controller can call Aladhan APIs.
import axios from "axios";

// Store the Aladhan Gregorian-to-Hijri API URL.
const HIJRI_API_URL = "https://api.aladhan.com/v1/gToH";

// Store the Aladhan prayer timings API URL.
const TIMINGS_API_URL = "https://api.aladhan.com/v1/timingsByCity";

// Convert a JavaScript date into DD-MM-YYYY for Aladhan.
const formatDateForAladhan = (date) => {
  // Read the day number from the date.
  const day = String(date.getDate()).padStart(2, "0");

  // Read the month number from the date.
  const month = String(date.getMonth() + 1).padStart(2, "0");

  // Read the full year from the date.
  const year = date.getFullYear();

  // Return the format Aladhan expects.
  return `${day}-${month}-${year}`;
};

// Convert a JavaScript date into YYYY-MM-DD for the frontend.
const formatDateForFrontend = (date) => {
  // Return the ISO date part only.
  return date.toISOString().split("T")[0];
};

// Remove timezone text from a prayer time like "18:45 (PKT)".
const cleanPrayerTime = (time) => {
  // Return only the HH:mm part.
  return time.split(" ")[0];
};

// Convert a time like "18:45" into minutes after midnight.
const convertTimeToMinutes = (time) => {
  // Split the time into hour and minute strings.
  const [hour, minute] = cleanPrayerTime(time).split(":");

  // Return total minutes after midnight.
  return Number(hour) * 60 + Number(minute);
};

// Convert minutes after midnight into HH:mm.
const convertMinutesToTime = (minutes) => {
  // Keep the value inside one day.
  const safeMinutes = ((minutes % 1440) + 1440) % 1440;

  // Calculate the hour value.
  const hour = Math.floor(safeMinutes / 60);

  // Calculate the minute value.
  const minute = safeMinutes % 60;

  // Return a padded HH:mm value.
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
};

// Convert HH:mm into 12-hour display text.
const formatTo12HourTime = (time) => {
  // Convert the time into minutes.
  const minutes = convertTimeToMinutes(time);

  // Calculate the 24-hour hour.
  const hour24 = Math.floor(minutes / 60);

  // Calculate the minute value.
  const minute = minutes % 60;

  // Decide AM or PM.
  const period = hour24 >= 12 ? "PM" : "AM";

  // Convert to 12-hour clock.
  const hour12 = hour24 % 12 || 12;

  // Return display text.
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
};

// Check whether a Gregorian date is in Ramadan.
const getHijriInfo = async (date) => {
  // Call Aladhan's Gregorian-to-Hijri API.
  const response = await axios.get(HIJRI_API_URL, {
    // Send the required query parameters.
    params: {
      // Send the date in DD-MM-YYYY format.
      date: formatDateForAladhan(date),
    },
  });

  // Read the Hijri date data from the response.
  const hijri = response.data.data.hijri;

  // Read the Hijri month number.
  const monthNumber = Number(hijri.month.number);

  // Return helpful Hijri details.
  return {
    // Store whether the month is Ramadan.
    isRamadan: monthNumber === 9,
    // Store the Hijri day.
    hijriDay: hijri.day,
    // Store the Hijri month name.
    hijriMonth: hijri.month.en,
    // Store the Hijri year.
    hijriYear: hijri.year,
  };
};

// Fetch prayer timings for one date and location.
const getPrayerTimings = async ({ date, city, country }) => {
  // Call Aladhan's city timing endpoint.
  const response = await axios.get(TIMINGS_API_URL, {
    // Send query parameters to Aladhan.
    params: {
      // Send the date in DD-MM-YYYY format.
      date: formatDateForAladhan(date),
      // Send the city.
      city,
      // Send the country.
      country,
      // Use method 2 for consistency with the app.
      method: 2,
    },
  });

  // Return only the timings object.
  return response.data.data.timings;
};

// Build Ramadan special blocked times from prayer timings.
const buildRamadanBlocks = (timings) => {
  // Convert Fajr to minutes.
  const fajrMinutes = convertTimeToMinutes(timings.Fajr);

  // Convert Maghrib to minutes.
  const maghribMinutes = convertTimeToMinutes(timings.Maghrib);

  // Convert Isha to minutes.
  const ishaMinutes = convertTimeToMinutes(timings.Isha);

  // Create the Suhoor block.
  const suhoor = {
    // Store the block name.
    name: "Suhoor",
    // Store the block warning label.
    label: "Suhoor time",
    // Start 30 minutes before Fajr.
    start: convertMinutesToTime(fajrMinutes - 30),
    // End at Fajr.
    end: convertMinutesToTime(fajrMinutes),
    // Store the duration.
    durationMinutes: 30,
  };

  // Create the Iftar block.
  const iftar = {
    // Store the block name.
    name: "Iftar",
    // Store the block warning label.
    label: "No meetings during Iftar",
    // Start at Maghrib.
    start: convertMinutesToTime(maghribMinutes),
    // End 45 minutes after Maghrib.
    end: convertMinutesToTime(maghribMinutes + 45),
    // Store the duration.
    durationMinutes: 45,
  };

  // Create the Taraweeh block.
  const taraweeh = {
    // Store the block name.
    name: "Taraweeh",
    // Store the block warning label.
    label: "Taraweeh prayer",
    // Start at Isha.
    start: convertMinutesToTime(ishaMinutes),
    // End one hour after Isha.
    end: convertMinutesToTime(ishaMinutes + 60),
    // Store the duration.
    durationMinutes: 60,
  };

  // Return all special Ramadan blocks.
  return [suhoor, iftar, taraweeh];
};

// Create a public Ramadan status endpoint.
export const getRamadanStatus = async (req, res) => {
  // Read city and country from the query string.
  const { city = "Lahore", country = "Pakistan" } = req.query;

  // Create today's date.
  const today = new Date();

  // Try to fetch Ramadan and prayer information.
  try {
    // Fetch Hijri details for today.
    const hijri = await getHijriInfo(today);

    // Fetch today's prayer timings.
    const timings = await getPrayerTimings({ date: today, city, country });

    // Build special Ramadan blocked times.
    const ramadanBlocks = buildRamadanBlocks(timings);

    // Return the Ramadan mode status.
    return res.json({
      // Tell the frontend whether Ramadan mode is active.
      isRamadan: hijri.isRamadan,
      // Send Hijri date information.
      hijri,
      // Send the location used.
      location: { city, country },
      // Send special Ramadan blocked times.
      ramadanBlocks,
      // Send an Iftar countdown target.
      iftarTime: ramadanBlocks.find((block) => block.name === "Iftar").start,
      // Send display-friendly times.
      displayBlocks: ramadanBlocks.map((block) => ({
        // Send the block name.
        name: block.name,
        // Send the block label.
        label: block.label,
        // Send the display start time.
        start: formatTo12HourTime(block.start),
        // Send the display end time.
        end: formatTo12HourTime(block.end),
      })),
    });
  } catch (error) {
    // Log the error for backend debugging.
    console.error(error.message);

    // Return a friendly error.
    return res.status(500).json({ message: "Could not load Ramadan mode data." });
  }
};

// Create a Ramadan calendar endpoint.
export const getRamadanCalendar = async (req, res) => {
  // Read city and country from the query string.
  const { city = "Lahore", country = "Pakistan" } = req.query;

  // Create today's date.
  const startDate = new Date();

  // Create an empty list for calendar days.
  const days = [];

  // Try to build a 30 day Ramadan calendar view.
  try {
    // Loop through the next 30 days.
    for (let index = 0; index < 30; index += 1) {
      // Create a date for this day.
      const date = new Date(startDate);

      // Move the date forward by the loop index.
      date.setDate(startDate.getDate() + index);

      // Fetch Hijri details for this day.
      const hijri = await getHijriInfo(date);

      // Fetch prayer timings for this day.
      const timings = await getPrayerTimings({ date, city, country });

      // Build special Ramadan blocked times.
      const ramadanBlocks = buildRamadanBlocks(timings);

      // Add this day to the calendar list.
      days.push({
        // Store the Gregorian date.
        date: formatDateForFrontend(date),
        // Store whether this day is Ramadan.
        isRamadan: hijri.isRamadan,
        // Store Hijri date details.
        hijri,
        // Store Ramadan special times.
        blocks: ramadanBlocks.map((block) => ({
          // Store the block name.
          name: block.name,
          // Store the block label.
          label: block.label,
          // Store display start.
          start: formatTo12HourTime(block.start),
          // Store display end.
          end: formatTo12HourTime(block.end),
        })),
      });
    }

    // Return the calendar days.
    return res.json({ city, country, days });
  } catch (error) {
    // Log the error for backend debugging.
    console.error(error.message);

    // Return a friendly error.
    return res.status(500).json({ message: "Could not load Ramadan calendar." });
  }
};
