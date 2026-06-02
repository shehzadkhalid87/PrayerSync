// Import axios so the backend can call the Aladhan prayer API.
import axios from "axios";

// Import the Meeting model so we can save checked meetings to MongoDB.
import Meeting from "../models/Meeting.js";

// Import WhatsApp notification helpers.
import { sendConflictAlertNotification, sendMeetingConfirmedNotification } from "../services/notificationService.js";

// Create a list of prayer names that commonly affect meeting schedules.
const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

// Convert a time like "13:30" into minutes after midnight.
const convertTimeToMinutes = (time) => {
  // Split the time into hour and minute strings.
  const [hour, minute] = time.split(":");

  // Convert hours to minutes and add the remaining minutes.
  return Number(hour) * 60 + Number(minute);
};

// Check whether a meeting is close to any prayer time.
const findPrayerConflict = (meetingTime, prayerTimings) => {
  // Convert the meeting time to minutes for easier comparison.
  const meetingMinutes = convertTimeToMinutes(meetingTime);

  // Look through each important prayer name.
  return PRAYER_NAMES.find((prayerName) => {
    // Get the prayer time from the API response.
    const prayerTime = prayerTimings[prayerName];

    // Remove timezone text from values like "13:15 (PKT)".
    const cleanPrayerTime = prayerTime.split(" ")[0];

    // Convert the prayer time into minutes.
    const prayerMinutes = convertTimeToMinutes(cleanPrayerTime);

    // Calculate how many minutes apart the meeting and prayer are.
    const difference = Math.abs(meetingMinutes - prayerMinutes);

    // Treat meetings within 30 minutes of prayer as a conflict.
    return difference <= 30;
  });
};

// Create beginner-friendly suggested times after a prayer conflict.
const createSuggestedTimes = (meetingTime) => {
  // Convert the meeting time into minutes.
  const meetingMinutes = convertTimeToMinutes(meetingTime);

  // Create the first suggestion one hour after the meeting time.
  const firstSuggestion = meetingMinutes + 60;

  // Create the second suggestion two hours after the meeting time.
  const secondSuggestion = meetingMinutes + 120;

  // Format a minute value as HH:mm.
  const formatMinutes = (minutes) => {
    // Keep the minutes inside the same day.
    const safeMinutes = ((minutes % 1440) + 1440) % 1440;

    // Calculate the hour.
    const hour = Math.floor(safeMinutes / 60);

    // Calculate the minute.
    const minute = safeMinutes % 60;

    // Return a padded HH:mm string.
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  };

  // Return two suggested times for the notification template.
  return [formatMinutes(firstSuggestion), formatMinutes(secondSuggestion)];
};

// Create a controller function for POST /api/meetings/check.
export const checkMeeting = async (req, res) => {
  // Read meeting details from the request body.
  const { title, date, time, city, country, attendeeName, whatsappNumber } = req.body;

  // Make sure the user sent all required fields.
  if (!title || !date || !time || !city || !country) {
    // Send a 400 response when fields are missing.
    return res.status(400).json({ message: "Please provide title, date, time, city, and country." });
  }

  // Try to call the prayer API and save the meeting.
  try {
    // Call Aladhan's timings API using city and country.
    const prayerResponse = await axios.get("https://api.aladhan.com/v1/timingsByCity", {
      // Send query parameters to the API.
      params: {
        // Send the meeting date to Aladhan.
        date,
        // Send the city to Aladhan.
        city,
        // Send the country to Aladhan.
        country,
      },
    });

    // Read prayer timings from the API response.
    const prayerTimings = prayerResponse.data.data.timings;

    // Check whether the meeting time is close to a prayer time.
    const conflictingPrayer = findPrayerConflict(time, prayerTimings);

    // Save the checked meeting in MongoDB.
    const meeting = await Meeting.create({
      // Save the title.
      title,
      // Save the date.
      date,
      // Save the time.
      time,
      // Save the city.
      city,
      // Save the country.
      country,
      // Save the attendee name for notifications.
      attendeeName,
      // Save the WhatsApp number for notifications.
      whatsappNumber,
      // Save true if there is a conflict and false if there is no conflict.
      hasPrayerConflict: Boolean(conflictingPrayer),
      // Save the conflicting prayer name if it exists.
      conflictingPrayer: conflictingPrayer || "",
    });

    // If there is a conflict, send a helpful warning.
    if (conflictingPrayer) {
      // Create suggested replacement times.
      const suggestions = createSuggestedTimes(time);

      // Send a WhatsApp conflict alert when a number is available.
      if (meeting.whatsappNumber) {
        // Send the conflict alert without blocking the API response.
        sendConflictAlertNotification({
          // Send to the meeting WhatsApp number.
          to: meeting.whatsappNumber,
          // Use the provided attendee name or fallback.
          name: meeting.attendeeName,
          // Use the meeting title.
          title: meeting.title,
          // Use the meeting time.
          time: meeting.time,
          // Use the conflicting prayer name.
          prayer: conflictingPrayer,
          // Include suggested times.
          suggestions,
        }).catch((error) => console.error(error.message));
      }

      // Return the conflict message to the frontend.
      return res.json({
        message: `This meeting may conflict with ${conflictingPrayer} prayer. Try moving it at least 30 minutes away from prayer time.`,
        suggestions,
      });
    }

    // Send a WhatsApp confirmation when a number is available.
    if (meeting.whatsappNumber) {
      // Send the confirmation without blocking the API response.
      sendMeetingConfirmedNotification({
        // Send to the meeting WhatsApp number.
        to: meeting.whatsappNumber,
        // Use the provided attendee name or fallback.
        name: meeting.attendeeName,
        // Use the meeting title.
        title: meeting.title,
        // Use the meeting date.
        date: meeting.date,
        // Use the meeting time.
        time: meeting.time,
      }).catch((error) => console.error(error.message));
    }

    // Send a success message when no conflict is found.
    return res.json({ message: "No prayer-time conflict found for this meeting." });
  } catch (error) {
    // Show the error in the backend terminal for debugging.
    console.error(error.message);

    // Send a friendly error response to the frontend.
    return res.status(500).json({ message: "Could not check prayer times right now." });
  }
};
