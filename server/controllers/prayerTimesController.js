// Import axios so the backend can call the Aladhan prayer times API.
import axios from "axios";

// Create a list of the five prayers we want to return to the frontend.
const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

// Convert a 24-hour time like "13:25" into a 12-hour time like "1:25 PM".
const formatTo12HourTime = (time) => {
  // Remove timezone text from values like "13:25 (PKT)".
  const cleanTime = time.split(" ")[0];

  // Split the clean time into hour and minute strings.
  const [hourText, minute] = cleanTime.split(":");

  // Convert the hour string into a number.
  const hour = Number(hourText);

  // Decide whether this time is AM or PM.
  const period = hour >= 12 ? "PM" : "AM";

  // Convert the 24-hour value into a 12-hour value.
  const hour12 = hour % 12 || 12;

  // Return the formatted time.
  return `${hour12}:${minute} ${period}`;
};

// Create a controller function for GET /api/prayer-times.
export const getPrayerTimes = async (req, res) => {
  // Read city and country from the query string.
  const { city, country } = req.query;

  // Check that the user provided a city.
  if (!city) {
    // Send a 400 response when city is missing.
    return res.status(400).json({ message: "City is required." });
  }

  // Check that the user provided a country.
  if (!country) {
    // Send a 400 response when country is missing.
    return res.status(400).json({ message: "Country is required." });
  }

  // Try to fetch and format prayer times.
  try {
    // Call Aladhan's timingsByCity endpoint.
    const response = await axios.get("https://api.aladhan.com/v1/timingsByCity", {
      // Send the query parameters required by Aladhan.
      params: {
        // Send the requested city.
        city,
        // Send the requested country.
        country,
        // Use method 2, which is the Islamic Society of North America calculation method.
        method: 2,
      },
    });

    // Read the timings object from the Aladhan response.
    const timings = response.data.data.timings;

    // Create an empty object for the formatted prayer times.
    const formattedPrayerTimes = {};

    // Loop over the five prayer names.
    PRAYER_NAMES.forEach((prayerName) => {
      // Format each prayer time into 12-hour format.
      formattedPrayerTimes[prayerName] = formatTo12HourTime(timings[prayerName]);
    });

    // Return the formatted prayer times to the frontend.
    return res.json({
      // Include the city that was searched.
      city,
      // Include the country that was searched.
      country,
      // Include only the five formatted prayer times.
      prayerTimes: formattedPrayerTimes,
    });
  } catch (error) {
    // Log the error in the terminal for debugging.
    console.error(error.message);

    // Return a friendly error message to the frontend.
    return res.status(500).json({ message: "Could not fetch prayer times. Please check the city and country." });
  }
};
