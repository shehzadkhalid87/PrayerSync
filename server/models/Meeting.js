// Import mongoose so we can define a MongoDB schema.
import mongoose from "mongoose";

// Create a schema that describes one meeting document.
const meetingSchema = new mongoose.Schema(
  {
    // Store the meeting title.
    title: {
      // The title should be text.
      type: String,
      // The title is required.
      required: true,
    },
    // Store the date of the meeting.
    date: {
      // The date is saved as text for beginner-friendly input handling.
      type: String,
      // The date is required.
      required: true,
    },
    // Store the time of the meeting.
    time: {
      // The time is saved as text like "13:30".
      type: String,
      // The time is required.
      required: true,
    },
    // Store the city used for prayer times.
    city: {
      // The city should be text.
      type: String,
      // The city is required.
      required: true,
    },
    // Store the country used for prayer times.
    country: {
      // The country should be text.
      type: String,
      // The country is required.
      required: true,
    },
    // Store the attendee or owner name for WhatsApp messages.
    attendeeName: {
      // The attendee name should be text.
      type: String,
      // Use a friendly fallback when no name is provided.
      default: "there",
    },
    // Store the WhatsApp number for meeting notifications.
    whatsappNumber: {
      // The WhatsApp number should be text like +923001234567.
      type: String,
      // Keep it optional for beginner-friendly testing.
      default: "",
    },
    // Store whether this meeting conflicts with prayer time.
    hasPrayerConflict: {
      // The value should be true or false.
      type: Boolean,
      // Start with false if we do not detect a conflict.
      default: false,
    },
    // Store the conflicting prayer name when a conflict exists.
    conflictingPrayer: {
      // The prayer name should be text.
      type: String,
      // Use an empty string when there is no conflict.
      default: "",
    },
  },
  {
    // Automatically add createdAt and updatedAt fields.
    timestamps: true,
  }
);

// Create the Meeting model from the schema.
const Meeting = mongoose.model("Meeting", meetingSchema);

// Export the model so controllers can save meetings.
export default Meeting;
