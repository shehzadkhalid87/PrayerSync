// Import moment so react-big-calendar can understand dates and times.
import moment from "moment";

// Import useMemo so calculated calendar events do not rebuild unnecessarily.
import { useMemo, useState } from "react";

// Import the main Calendar component from react-big-calendar.
import { Calendar, momentLocalizer } from "react-big-calendar";

// Import the default react-big-calendar styles.
import "react-big-calendar/lib/css/react-big-calendar.css";

// Create a localizer so the calendar knows how to format dates with moment.
const localizer = momentLocalizer(moment);

// Store the prayer names shown on every day.
const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

// Store simple default prayer times for the visual calendar demo.
const DEFAULT_PRAYER_TIMES = {
  // Store Fajr time.
  Fajr: "05:00",
  // Store Dhuhr time.
  Dhuhr: "12:30",
  // Store Asr time.
  Asr: "16:15",
  // Store Maghrib time.
  Maghrib: "18:45",
  // Store Isha time.
  Isha: "20:15",
};

// Store the starter meeting data shown on the calendar.
const STARTER_MEETINGS = [
  // Add one normal meeting.
  { id: 1, title: "Supplier call", date: new Date(), startTime: "10:00", duration: 60 },
  // Add one meeting near Maghrib to demonstrate conflict styling.
  { id: 2, title: "Investor update", date: new Date(), startTime: "18:35", duration: 45 },
];

// Convert a time string like "18:45" into hour and minute numbers.
const splitTime = (time) => {
  // Split the time into text pieces.
  const [hour, minute] = time.split(":");

  // Return the hour and minute as numbers.
  return { hour: Number(hour), minute: Number(minute) };
};

// Create a Date object for a specific day and time.
const createDateTime = (day, time) => {
  // Split the time into hour and minute numbers.
  const { hour, minute } = splitTime(time);

  // Create a new date so the original date is not changed.
  const date = new Date(day);

  // Set the hour, minute, second, and millisecond.
  date.setHours(hour, minute, 0, 0);

  // Return the completed date and time.
  return date;
};

// Add minutes to a Date object.
const addMinutes = (date, minutes) => {
  // Copy the date so the original date is not changed.
  const nextDate = new Date(date);

  // Add the requested number of minutes.
  nextDate.setMinutes(nextDate.getMinutes() + minutes);

  // Return the updated date.
  return nextDate;
};

// Check whether two date ranges overlap.
const rangesOverlap = (firstStart, firstEnd, secondStart, secondEnd) => {
  // Return true when the first range starts before the second ends and ends after the second starts.
  return firstStart < secondEnd && firstEnd > secondStart;
};

// Check whether a meeting conflicts with any prayer block.
const findMeetingConflict = (meetingStart, meetingEnd, prayerEvents) => {
  // Look for one prayer event that overlaps the meeting.
  const conflict = prayerEvents.find((prayerEvent) => rangesOverlap(meetingStart, meetingEnd, prayerEvent.start, prayerEvent.end));

  // Return the prayer name if there is a conflict.
  return conflict ? conflict.prayerName : null;
};

// Build prayer events for every visible day in the current month.
const buildPrayerEvents = (visibleDate) => {
  // Find the first day of the month.
  const monthStart = moment(visibleDate).startOf("month");

  // Find the last day of the month.
  const monthEnd = moment(visibleDate).endOf("month");

  // Create an empty list for prayer events.
  const events = [];

  // Loop through each day in the month.
  for (let day = monthStart.clone(); day.isSameOrBefore(monthEnd, "day"); day.add(1, "day")) {
    // Loop through each prayer name.
    PRAYER_NAMES.forEach((prayerName) => {
      // Create the prayer start date.
      const start = createDateTime(day.toDate(), DEFAULT_PRAYER_TIMES[prayerName]);

      // Create the prayer end date 20 minutes later.
      const end = addMinutes(start, 20);

      // Add this prayer block to the event list.
      events.push({
        // Create a stable id for this prayer event.
        id: `prayer-${day.format("YYYY-MM-DD")}-${prayerName}`,
        // Show the prayer name inside the calendar block.
        title: prayerName,
        // Store the start date and time.
        start,
        // Store the end date and time.
        end,
        // Mark this event as a prayer block.
        type: "prayer",
        // Store the prayer name for conflict checks and tooltips.
        prayerName,
        // Tell the UI this event should not be clickable for adding meetings.
        blocked: true,
      });
    });
  }

  // Return all prayer events.
  return events;
};

// Create the CalendarView component.
function CalendarView() {
  // Store the calendar month currently being viewed.
  const [visibleDate, setVisibleDate] = useState(new Date());

  // Store the user's meetings.
  const [meetings, setMeetings] = useState(STARTER_MEETINGS);

  // Store details for the meeting modal.
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  // Build prayer events when the visible month changes.
  const prayerEvents = useMemo(() => buildPrayerEvents(visibleDate), [visibleDate]);

  // Build meeting events whenever meetings or prayer events change.
  const meetingEvents = useMemo(() => {
    // Convert each meeting into a react-big-calendar event.
    return meetings.map((meeting) => {
      // Create the meeting start date.
      const start = createDateTime(meeting.date, meeting.startTime);

      // Create the meeting end date using duration.
      const end = addMinutes(start, meeting.duration);

      // Find a conflicting prayer if one exists.
      const conflictPrayer = findMeetingConflict(start, end, prayerEvents);

      // Return the calendar-ready meeting event.
      return {
        // Store the meeting id.
        id: meeting.id,
        // Show the meeting title in the calendar.
        title: meeting.title,
        // Store the meeting start date.
        start,
        // Store the meeting end date.
        end,
        // Mark this event as a meeting.
        type: "meeting",
        // Store whether the meeting has a conflict.
        hasConflict: Boolean(conflictPrayer),
        // Store which prayer conflicts with the meeting.
        conflictPrayer,
        // Store the original meeting object for details.
        meeting,
      };
    });
  }, [meetings, prayerEvents]);

  // Combine prayer and meeting events for the calendar.
  const calendarEvents = useMemo(() => [...prayerEvents, ...meetingEvents], [prayerEvents, meetingEvents]);

  // Style each calendar event based on its type.
  const eventPropGetter = (event) => {
    // Style prayer blocks in Islamic green.
    if (event.type === "prayer") {
      // Return green block styles.
      return {
        // Add a custom class for extra CSS control.
        className: "prayersync-prayer-event",
        // Add inline styles for react-big-calendar.
        style: {
          // Use a deep green background.
          backgroundColor: "#047857",
          // Use a gold border.
          border: "1px solid #fbbf24",
          // Use white readable text.
          color: "#ffffff",
          // Prevent pointer cursor because prayer blocks are not clickable.
          cursor: "not-allowed",
        },
      };
    }

    // Style conflicting meetings in red.
    if (event.hasConflict) {
      // Return red conflict styles.
      return {
        // Add a custom class for conflict events.
        className: "prayersync-conflict-event",
        // Add inline styles for react-big-calendar.
        style: {
          // Use blue fill for meetings.
          backgroundColor: "#2563eb",
          // Use a red border for conflicts.
          border: "2px solid #dc2626",
          // Use white readable text.
          color: "#ffffff",
        },
      };
    }

    // Style normal meetings in blue.
    return {
      // Add a custom class for meeting events.
      className: "prayersync-meeting-event",
      // Add inline styles for react-big-calendar.
      style: {
        // Use blue for meetings.
        backgroundColor: "#2563eb",
        // Use a darker blue border.
        border: "1px solid #1d4ed8",
        // Use white readable text.
        color: "#ffffff",
      },
    };
  };

  // Add custom props to date cells.
  const dayPropGetter = (date) => {
    // Check whether this date is today.
    const isToday = moment(date).isSame(new Date(), "day");

    // Return special styling for today.
    return {
      // Add a class when the date is today.
      className: isToday ? "prayersync-today-cell" : "",
    };
  };

  // Handle clicks on empty calendar time slots.
  const handleSelectSlot = (slotInfo) => {
    // Ask the user for a meeting title.
    const title = window.prompt("Meeting title");

    // Stop if the user cancels or leaves the title empty.
    if (!title) {
      // Exit the function.
      return;
    }

    // Create a default 30 minute meeting.
    const newMeeting = {
      // Create a unique id using the current timestamp.
      id: Date.now(),
      // Store the title entered by the user.
      title,
      // Store the selected calendar date.
      date: slotInfo.start,
      // Store the selected start time in 24-hour format.
      startTime: moment(slotInfo.start).format("HH:mm"),
      // Store the default meeting duration.
      duration: 30,
    };

    // Add the new meeting to the meetings list.
    setMeetings((currentMeetings) => [...currentMeetings, newMeeting]);
  };

  // Handle clicks on existing calendar events.
  const handleSelectEvent = (event) => {
    // Do not open details for prayer blocks.
    if (event.type === "prayer") {
      // Exit because prayer time is blocked.
      return;
    }

    // Store this meeting so the details modal can open.
    setSelectedMeeting(event);
  };

  // Return the calendar UI.
  return (
    // This wrapper creates a green and gold calendar section.
    <section className="mt-8 rounded-lg border border-amber-200 bg-white p-5 shadow-sm md:p-6">
      {/* This header introduces the calendar. */}
      <div className="mb-5 border-b border-emerald-100 pb-4">
        {/* This small label gives the section context. */}
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Calendar</p>

        {/* This heading names the feature. */}
        <h2 className="mt-1 text-2xl font-bold text-emerald-900">Monthly prayer-aware schedule</h2>

        {/* This paragraph explains the color system. */}
        <p className="mt-2 text-sm text-slate-600">
          Prayer times are green, meetings are blue, and conflicts use a red border.
        </p>
      </div>

      {/* This legend explains the calendar colors. */}
      <div className="mb-4 flex flex-wrap gap-3 text-sm">
        {/* This legend item describes prayer blocks. */}
        <span className="rounded-md bg-emerald-700 px-3 py-1 font-medium text-white">Prayer block</span>

        {/* This legend item describes meetings. */}
        <span className="rounded-md bg-blue-600 px-3 py-1 font-medium text-white">Meeting</span>

        {/* This legend item describes conflicts. */}
        <span className="rounded-md border-2 border-red-600 bg-blue-600 px-3 py-1 font-medium text-white">Conflict</span>
      </div>

      {/* This div gives the calendar a stable responsive height. */}
      <div className="h-[680px] overflow-hidden rounded-lg border border-emerald-100 bg-emerald-50/30 p-2">
        {/* This is the react-big-calendar monthly view. */}
        <Calendar
          // Tell the calendar which localizer to use.
          localizer={localizer}
          // Pass all prayer and meeting events.
          events={calendarEvents}
          // Start the calendar on the visible date.
          date={visibleDate}
          // Update visibleDate when the user navigates months.
          onNavigate={(nextDate) => setVisibleDate(nextDate)}
          // Show the monthly calendar view.
          view="month"
          // Allow only the month view.
          views={["month"]}
          // Make empty slots selectable.
          selectable
          // Run this when the user clicks an empty time slot or date area.
          onSelectSlot={handleSelectSlot}
          // Run this when the user clicks a meeting or prayer event.
          onSelectEvent={handleSelectEvent}
          // Apply custom event colors.
          eventPropGetter={eventPropGetter}
          // Apply today's highlighted date cell.
          dayPropGetter={dayPropGetter}
          // Show browser tooltips on hover.
          tooltipAccessor={(event) =>
            event.type === "prayer"
              ? `${event.prayerName} prayer time is blocked for 20 minutes`
              : event.hasConflict
                ? `${event.title} conflicts with ${event.conflictPrayer}`
                : event.title
          }
          // Use the event title as the display title.
          titleAccessor="title"
          // Set the calendar height to fill its wrapper.
          style={{ height: "100%" }}
        />
      </div>

      {/* This modal appears when a meeting is clicked. */}
      {selectedMeeting && (
        // This overlay dims the page behind the details popup.
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 px-4 py-6">
          {/* This panel shows meeting details. */}
          <div className="w-full max-w-md rounded-lg border border-amber-200 bg-white p-5 shadow-xl">
            {/* This heading shows the meeting title. */}
            <h3 className="text-xl font-bold text-emerald-900">{selectedMeeting.title}</h3>

            {/* This paragraph shows the meeting date. */}
            <p className="mt-3 text-sm text-slate-600">Date: {moment(selectedMeeting.start).format("MMMM D, YYYY")}</p>

            {/* This paragraph shows the meeting time. */}
            <p className="mt-2 text-sm text-slate-600">
              Time: {moment(selectedMeeting.start).format("h:mm A")} - {moment(selectedMeeting.end).format("h:mm A")}
            </p>

            {/* This message appears only when the meeting conflicts with prayer. */}
            {selectedMeeting.hasConflict && (
              // This red box clearly identifies the conflict.
              <p className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
                Conflict: overlaps {selectedMeeting.conflictPrayer} prayer.
              </p>
            )}

            {/* This footer contains the close button. */}
            <div className="mt-5 flex justify-end">
              {/* This button closes the modal. */}
              <button
                className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                onClick={() => setSelectedMeeting(null)}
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

// Export CalendarView so App.js can render it.
export default CalendarView;
