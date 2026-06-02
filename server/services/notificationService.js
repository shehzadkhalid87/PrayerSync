// Import Twilio so this service can send WhatsApp messages.
import twilio from "twilio";

// Read the Twilio account SID from environment variables.
const accountSid = process.env.TWILIO_ACCOUNT_SID;

// Read the Twilio auth token from environment variables.
const authToken = process.env.TWILIO_AUTH_TOKEN;

// Read the Twilio WhatsApp sender number from environment variables.
const whatsappFrom = process.env.TWILIO_WHATSAPP_FROM;

// Check whether the Twilio account SID looks real.
const hasRealAccountSid = accountSid && accountSid.startsWith("AC");

// Check whether the Twilio auth token looks real.
const hasRealAuthToken = authToken && authToken !== "your_twilio_auth_token";

// Check whether the WhatsApp sender looks usable.
const hasRealWhatsAppSender = whatsappFrom && whatsappFrom.startsWith("whatsapp:");

// Create the Twilio client only when real credentials exist.
const twilioClient = hasRealAccountSid && hasRealAuthToken ? twilio(accountSid, authToken) : null;

// Add the WhatsApp prefix when a phone number does not already include it.
const formatWhatsAppNumber = (phoneNumber) => {
  // Return an empty value if no phone number was provided.
  if (!phoneNumber) {
    // Stop formatting when the phone number is missing.
    return "";
  }

  // Return the number unchanged when it already starts with whatsapp:.
  if (phoneNumber.startsWith("whatsapp:")) {
    // Twilio already understands this value.
    return phoneNumber;
  }

  // Add Twilio's required WhatsApp prefix.
  return `whatsapp:${phoneNumber}`;
};

// Send a WhatsApp message through Twilio.
export const sendWhatsAppMessage = async ({ to, message }) => {
  // Check that Twilio credentials are configured.
  if (!twilioClient || !hasRealWhatsAppSender) {
    // Log a helpful setup warning during development.
    console.warn("Twilio WhatsApp is not configured. Message was not sent.");

    // Return a safe response for local development.
    return { skipped: true, reason: "Twilio WhatsApp is not configured." };
  }

  // Format the receiver phone number for WhatsApp.
  const formattedTo = formatWhatsAppNumber(to);

  // Send the WhatsApp message using Twilio.
  return twilioClient.messages.create({
    // Set the message body.
    body: message,
    // Set the WhatsApp sender number.
    from: whatsappFrom,
    // Set the WhatsApp receiver number.
    to: formattedTo,
  });
};

// Build the meeting confirmed template.
export const buildMeetingConfirmedMessage = ({ name, title, date, time }) => {
  // Return the exact meeting confirmation message.
  return `Assalamu Alaikum ${name}!
Your meeting ${title} is confirmed
for ${date} at ${time}.
This time does not conflict with
any prayer times. JazakAllah Khair!
- PrayerSync`;
};

// Build the conflict alert template.
export const buildConflictAlertMessage = ({ name, title, time, prayer, suggestions }) => {
  // Read the first suggested time.
  const firstTime = suggestions?.[0] || "No suggestion available";

  // Read the second suggested time.
  const secondTime = suggestions?.[1] || "No suggestion available";

  // Return the exact conflict alert message.
  return `Assalamu Alaikum ${name}!
Your meeting ${title} at ${time}
conflicts with ${prayer} prayer.
We suggest these better times:
1. ${firstTime}
2. ${secondTime}
Please reschedule. JazakAllah!
- PrayerSync`;
};

// Build a reminder message for 30 minutes before a meeting.
export const buildMeetingReminderMessage = ({ name, title, time }) => {
  // Return a reminder message.
  return `Assalamu Alaikum ${name}!
Reminder: your meeting ${title} starts at ${time}.
This is your 30 minute reminder.
- PrayerSync`;
};

// Build a daily schedule message for the morning.
export const buildDailyScheduleMessage = ({ name, meetings }) => {
  // Create readable meeting lines.
  const meetingLines = meetings.length
    // Format each meeting when meetings exist.
    ? meetings.map((meeting, index) => `${index + 1}. ${meeting.title} at ${meeting.time}`).join("\n")
    // Use a calm fallback when there are no meetings.
    : "No meetings scheduled today.";

  // Return the daily schedule message.
  return `Assalamu Alaikum ${name}!
Here is your PrayerSync schedule for today:
${meetingLines}
May your day be productive and blessed.
- PrayerSync`;
};

// Build a Suhoor reminder message.
export const buildSuhoorReminderMessage = ({ name, suhoorEndTime }) => {
  // Return the Suhoor reminder text.
  return `Assalamu Alaikum ${name}!
Suhoor reminder: Suhoor ends at ${suhoorEndTime}.
Please prepare before Fajr.
- PrayerSync`;
};

// Build an Iftar reminder message.
export const buildIftarReminderMessage = ({ name, iftarTime }) => {
  // Return the Iftar reminder text.
  return `Assalamu Alaikum ${name}!
Iftar countdown: Iftar is at ${iftarTime}.
May Allah accept your fast.
- PrayerSync`;
};

// Build the no meetings during Iftar warning.
export const buildNoMeetingsDuringIftarMessage = ({ name, title, iftarTime }) => {
  // Return the Iftar warning text.
  return `Assalamu Alaikum ${name}!
Your meeting ${title} overlaps Iftar at ${iftarTime}.
No meetings during Iftar.
Please reschedule this meeting.
- PrayerSync`;
};

// Send a meeting confirmation WhatsApp notification.
export const sendMeetingConfirmedNotification = async ({ to, name, title, date, time }) => {
  // Build the confirmation message.
  const message = buildMeetingConfirmedMessage({ name, title, date, time });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send a prayer conflict WhatsApp alert.
export const sendConflictAlertNotification = async ({ to, name, title, time, prayer, suggestions }) => {
  // Build the conflict alert message.
  const message = buildConflictAlertMessage({ name, title, time, prayer, suggestions });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send a meeting reminder WhatsApp notification.
export const sendMeetingReminderNotification = async ({ to, name, title, time }) => {
  // Build the reminder message.
  const message = buildMeetingReminderMessage({ name, title, time });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send a daily schedule WhatsApp notification.
export const sendDailyScheduleNotification = async ({ to, name, meetings }) => {
  // Build the daily schedule message.
  const message = buildDailyScheduleMessage({ name, meetings });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send a Suhoor reminder WhatsApp notification.
export const sendSuhoorReminderNotification = async ({ to, name, suhoorEndTime }) => {
  // Build the Suhoor reminder message.
  const message = buildSuhoorReminderMessage({ name, suhoorEndTime });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send an Iftar reminder WhatsApp notification.
export const sendIftarReminderNotification = async ({ to, name, iftarTime }) => {
  // Build the Iftar reminder message.
  const message = buildIftarReminderMessage({ name, iftarTime });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};

// Send a no-meetings-during-Iftar WhatsApp warning.
export const sendNoMeetingsDuringIftarNotification = async ({ to, name, title, iftarTime }) => {
  // Build the Iftar warning message.
  const message = buildNoMeetingsDuringIftarMessage({ name, title, iftarTime });

  // Send the message through Twilio.
  return sendWhatsAppMessage({ to, message });
};
