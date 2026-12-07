
import FullCalendar from "@fullcalendar/react";

import classicThemePlugin from "@fullcalendar/react/themes/classic";
import dayGridPlugin from "@fullcalendar/react/daygrid";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

const EventCalendar = ({ events = [], compact = false }) => {

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const todayDate = getTodayDate();


  // Convert backend events into FullCalendar events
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

      const mode = String(event.mode || "")
        .trim()
        .toLowerCase();

      const isCompleted = eventDate < todayDate;
      const isOnline = mode === "online";

      // Event colors based on status and mode
      let backgroundColor;
      let textColor;

      if (isCompleted) {
        backgroundColor = "#9CA3AF";
        textColor = "#FFFFFF";
      } else if (isOnline) {
        backgroundColor = "#5E3B8C";
        textColor = "#FFFFFF";
      } else {
        backgroundColor = "#F6C445";
        textColor = "#2D2040";
      }

      return {
        id: String(event.id),
        title: event.title,

        start: `${eventDate}T${startTime}`,

        end: endTime
          ? `${eventDate}T${endTime}`
          : undefined,

        backgroundColor,
        borderColor: backgroundColor,
        textColor,

        classNames: [
          isCompleted
            ? "completed-event"
            : isOnline
              ? "online-event"
              : "offline-event",
        ],

        extendedProps: {
          mode: event.mode,
          description: event.description,
          venue: event.venue,
          eventDate,
          isCompleted,
        },
      };
    });


  // Apply colors directly to rendered events
  const handleEventMount = (info) => {

    const details = info.event.extendedProps;

    const isCompleted = details.isCompleted;
    const isOnline = String(details.mode || "")
      .trim()
      .toLowerCase() === "online";

    let backgroundColor;
    let textColor;

    if (isCompleted) {
      backgroundColor = "#9CA3AF";
      textColor = "#FFFFFF";
    } else if (isOnline) {
      backgroundColor = "#5E3B8C";
      textColor = "#FFFFFF";
    } else {
      backgroundColor = "#F6C445";
      textColor = "#2D2040";
    }

    info.el.style.setProperty(
      "background-color",
      backgroundColor,
      "important"
    );

    info.el.style.setProperty(
      "border-color",
      backgroundColor,
      "important"
    );

    info.el.style.setProperty(
      "color",
      textColor,
      "important"
    );

    info.el.querySelectorAll("*").forEach((element) => {
      element.style.setProperty(
        "color",
        textColor,
        "important"
      );
    });
  };


  // Event click handler
  const handleEventClick = (info) => {

    const event = info.event;
    const details = event.extendedProps;

    const date = event.start
      ? event.start.toLocaleDateString("en-IN")
      : "Not specified";

    const time = event.start
      ? event.start.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "Not specified";

    const status = details.isCompleted
      ? "Completed"
      : "Upcoming";

    alert(
      `Event: ${event.title}\n\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Venue: ${details.venue || "Not specified"}\n` +
      `Mode: ${details.mode || "Not specified"}\n` +
      `Status: ${status}\n\n` +
      `Description: ${details.description || "No description"}`
    );
  };


  return (
    <div
      className={`event-calendar rounded-2xl border border-gray-100 bg-white shadow-sm ${
        compact ? "p-3 sm:p-4" : "p-4 sm:p-6"
      }`}
    >

      {/* Calendar heading */}
      {!compact && (
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-[#2D2040]">
            Event Calendar
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View all scheduled events, including completed events.
          </p>
        </div>
      )}


      {/* FullCalendar */}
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

        eventDidMount={handleEventMount}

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


      {/* Calendar Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-gray-100 pt-4">

        {/* Online */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#5E3B8C]" />
          <span className="text-xs text-gray-600">
            Upcoming Online
          </span>
        </div>


        {/* Offline */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#F6C445]" />
          <span className="text-xs text-gray-600">
            Upcoming Offline
          </span>
        </div>


        {/* Completed */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#9CA3AF]" />
          <span className="text-xs text-gray-600">
            Completed
          </span>
        </div>


        {/* Event count */}
        <span className="ml-auto text-xs text-gray-500">
          {calendarEvents.length} events
        </span>

      </div>

    </div>
  );
};

export default EventCalendar;
