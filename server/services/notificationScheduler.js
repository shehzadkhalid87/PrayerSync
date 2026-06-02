// Import node-cron so notifications can run on a schedule.
import cron from "node-cron";

// Import the Meeting model so scheduled jobs can find meetings.
import Meeting from "../models/Meeting.js";

// Import the User model so scheduled jobs can find users.
import User from "../models/User.js";

// Import notification functions from the WhatsApp service.
import { sendDailyScheduleNotification, sendMeetingReminderNotification } from "./notificationService.js";

// Convert today's date into the same YYYY-MM-DD style used by date inputs.
const getTodayDateString = () => {
  // Create a date object for now.
  const today = new Date();

  // Return only the YYYY-MM-DD part.
  return today.toISOString().split("T")[0];
};

// Convert a meeting date and time into a JavaScript Date object.
const buildMeetingDateTime = (date, time) => {
  // Combine date and time into one ISO-like string.
  return new Date(`${date}T${time}:00`);
};

// Find meetings that start about 30 minutes from now.
const findMeetingsStartingSoon = async () => {
  // Create a date for the current time.
  const now = new Date();

  // Create the lower reminder window.
  const windowStart = new Date(now.getTime() + 29 * 60 * 1000);

  // Create the upper reminder window.
  const windowEnd = new Date(now.getTime() + 31 * 60 * 1000);

  // Find meetings scheduled for today.
  const meetings = await Meeting.find({ date: getTodayDateString() });

  // Keep only meetings that start inside the reminder window.
  return meetings.filter((meeting) => {
    // Build the full meeting date and time.
    const meetingDateTime = buildMeetingDateTime(meeting.date, meeting.time);

    // Return true when the meeting is inside the reminder window.
    return meetingDateTime >= windowStart && meetingDateTime <= windowEnd;
  });
};

// Start the 30 minute reminder cron job.
export const startMeetingReminderJob = () => {
  // Run this job every minute.
  cron.schedule("* * * * *", async () => {
    // Find meetings that need reminders.
    const meetings = await findMeetingsStartingSoon();

    // Loop over each meeting that needs a reminder.
    for (const meeting of meetings) {
      // Skip reminders when the meeting has no WhatsApp number.
      if (!meeting.whatsappNumber) {
        // Continue to the next meeting.
        continue;
      }

      // Send the reminder WhatsApp message.
      await sendMeetingReminderNotification({
        // Send to the meeting WhatsApp number.
        to: meeting.whatsappNumber,
        // Use the stored attendee name or a friendly fallback.
        name: meeting.attendeeName || "there",
        // Use the meeting title.
        title: meeting.title,
        // Use the meeting time.
        time: meeting.time,
      });
    }
  });
};

// Start the daily morning schedule cron job.
export const startDailyScheduleJob = () => {
  // Run this job every day at 8:00 AM server time.
  cron.schedule("0 8 * * *", async () => {
    // Find all users.
    const users = await User.find({});

    // Find today's date string.
    const today = getTodayDateString();

    // Loop over every user.
    for (const user of users) {
      // Skip users without a WhatsApp number.
      if (!user.whatsappNumber) {
        // Continue to the next user.
        continue;
      }

      // Find today's meetings for this user's city and country.
      const meetings = await Meeting.find({ date: today, city: user.city, country: user.country });

      // Send the daily schedule WhatsApp message.
      await sendDailyScheduleNotification({
        // Send to the user's WhatsApp number.
        to: user.whatsappNumber,
        // Use the user's name.
        name: user.name,
        // Send today's meetings.
        meetings,
      });
    }
  });
};

// Start all notification cron jobs.
export const startNotificationJobs = () => {
  // Start the 30 minute reminder job.
  startMeetingReminderJob();

  // Start the daily morning schedule job.
  startDailyScheduleJob();
};
