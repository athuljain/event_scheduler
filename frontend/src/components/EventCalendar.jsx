
import FullCalendar from "@fullcalendar/react";

import classicThemePlugin from "@fullcalendar/react/themes/classic";
import dayGridPlugin from "@fullcalendar/react/daygrid";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

const EventCalendar = ({ events = [], compact = false }) => {

  // Convert backend events into calendar events
  const calendarEvents = events
    .filter((event) => event.event_date && event.title)
    .map((event) => {
      const eventDate = String(event.event_date).slice(0, 10);

      const startTime = event.start_time
        ? String(event.start_time).slice(0, 5)
        : "00:00";

      const endTime = event.end_time
        ? String(event.end_time).slice(0, 5)
        : null;

      return {
        id: String(event.id),
        title: event.title,

        start: `${eventDate}T${startTime}`,

        end: endTime
          ? `${eventDate}T${endTime}`
          : undefined,

        backgroundColor:
          event.mode === "online" ? "#5E3B8C" : "#D9A900",

        borderColor:
          event.mode === "online" ? "#5E3B8C" : "#D9A900",

        textColor:
          event.mode === "online" ? "#FFFFFF" : "#2D2040",

        extendedProps: {
          description: event.description,
          venue: event.venue,
          mode: event.mode,
        },
      };
    });

  // Event click
  const handleEventClick = (info) => {
    const event = info.event;
    const details = event.extendedProps;

    alert(
      `Event: ${event.title}\n\n` +
      `Date: ${event.start?.toLocaleDateString("en-IN")}\n` +
      `Time: ${event.start?.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })}\n` +
      `Venue: ${details.venue || "Not specified"}\n` +
      `Mode: ${details.mode || "Not specified"}\n\n` +
      `Description: ${details.description || "No description"}`
    );
  };

  return (
    <div
      className={`event-calendar rounded-2xl border border-gray-100 bg-white shadow-sm ${
        compact ? "p-3 sm:p-4" : "p-4 sm:p-6"
      }`}
    >

      {!compact && (
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-[#2D2040]">
            Event Calendar
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View all scheduled events.
          </p>
        </div>
      )}

      <FullCalendar
        plugins={[
          classicThemePlugin,
          dayGridPlugin,
        ]}

        initialView="dayGridMonth"

        headerToolbar={{
          left: "prev,next",
          center: "title",
          right: "today",
        }}

        events={calendarEvents}

        eventClick={handleEventClick}

        height={compact ? 400 : "auto"}

        contentHeight={compact ? 340 : "auto"}

        dayMaxEvents={compact ? 2 : 3}

        weekends={true}

        eventDisplay="block"

        fixedWeekCount={false}

        showNonCurrentDates={false}

        eventTimeFormat={{
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }}

        buttonText={{
          today: "Today",
        }}

        noEventsContent="No events scheduled"

      />

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-5 border-t border-gray-100 pt-4">

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#5E3B8C]" />
          <span className="text-xs text-gray-600">
            Online
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#D9A900]" />
          <span className="text-xs text-gray-600">
            Offline
          </span>
        </div>

        <span className="ml-auto text-xs text-gray-500">
          {calendarEvents.length} events
        </span>

      </div>

    </div>
  );
};

export default EventCalendar;
