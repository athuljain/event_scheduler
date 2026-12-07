
import { useCallback, useEffect, useState } from "react";

import api from "../services/api";
import EventCard from "../components/EventCard";
import EventCalendar from "../components/EventCalendar";

const Home = () => {
  const [events, setEvents] = useState([]);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };


  // Filter out completed events
  const upcomingEvents = events.filter((event) => {
    if (!event.event_date) return false;

    const eventDate = String(event.event_date).slice(0, 10);

    return eventDate >= getTodayDate();
  });


  // Fetch events from backend
  const fetchEvents = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/events", {
        params: filters,
      });

      const fetchedEvents = response.data.events;

      setEvents(
        Array.isArray(fetchedEvents) ? fetchedEvents : []
      );

    } catch (err) {
      console.error("Fetch events error:", err);

      setError(
        err.response?.data?.message || "Unable to load events"
      );

    } finally {
      setLoading(false);
    }
  }, []);


  // Load events when page opens
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchEvents]);


  // Apply date filter
  const handleFilter = (e) => {
    e.preventDefault();

    if (startDate && endDate && startDate > endDate) {
      setError("Start date cannot be after end date");
      return;
    }

    fetchEvents({
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    });
  };


  // Clear date filter
  const clearFilters = () => {
    setStartDate("");
    setEndDate("");
    fetchEvents();
  };


  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-3xl bg-[#5E3B8C] px-6 py-12 shadow-xl sm:px-10 sm:py-16 lg:px-16 lg:py-20">

            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#F6C445]/20 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#F6C445]/40 bg-white/10 px-4 py-2 text-sm font-semibold text-[#F6C445]">
                <span className="h-2 w-2 rounded-full bg-[#F6C445]" />
                Discover What's Happening
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                Find Your Next
                <span className="block text-[#F6C445]">
                  Event.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Explore upcoming workshops, sessions, meetings
                and exciting events. Discover new experiences
                and never miss an opportunity.
              </p>

              <a
                href="#upcoming-events"
                className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#F6C445] px-6 py-3.5 text-sm font-bold text-[#5E3B8C] shadow-md transition hover:-translate-y-1 hover:bg-[#ffda70]"
              >
                Explore Events →
              </a>

            </div>

            <div className="pointer-events-none absolute -bottom-16 -right-10 hidden h-64 w-64 rounded-full border-[28px] border-[#F6C445]/20 lg:block" />

          </div>
        </div>
      </section>


      {/* Upcoming Events Section */}
      <section
        id="upcoming-events"
        className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E3B8C]">
                What's coming up
              </span>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2D2040] sm:text-4xl">
                Upcoming Events
              </h2>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Explore all scheduled events.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F6C445]/20 px-5 py-2.5 text-sm font-bold text-[#5E3B8C]">
              <span className="h-2 w-2 rounded-full bg-[#5E3B8C]" />
              {upcomingEvents.length} Events
            </div>

          </div>


          {/* Date Filter */}
          <form
            onSubmit={handleFilter}
            className="mb-8 rounded-2xl border border-[#5E3B8C]/10 bg-white p-5 shadow-[0_8px_30px_rgba(94,59,140,0.07)] sm:p-6"
          >

            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#2D2040]">
                Find Events by Date
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Select a date range to filter events.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto] lg:items-end">

              {/* Start Date */}
              <div>
                <label
                  htmlFor="startDate"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Start Date
                </label>

                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#5E3B8C] focus:ring-4 focus:ring-[#5E3B8C]/10"
                />
              </div>


              {/* End Date */}
              <div>
                <label
                  htmlFor="endDate"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  End Date
                </label>

                <input
                  id="endDate"
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#5E3B8C] focus:ring-4 focus:ring-[#5E3B8C]/10"
                />
              </div>


              {/* Apply Filter */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#5E3B8C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#4B2D73] sm:w-auto"
              >
                Apply Filter
              </button>


              {/* Clear Filter */}
              <button
                type="button"
                onClick={clearFilters}
                className="w-full rounded-xl border border-[#F6C445] bg-[#F6C445]/20 px-6 py-3 text-sm font-bold text-[#5E3B8C] transition hover:bg-[#F6C445] sm:w-auto"
              >
                Clear
              </button>

            </div>
          </form>


          {/* Event Cards Section */}
          <div className="mb-12">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#2D2040]">
                All Events
              </h3>

              {!loading && !error && (
                <span className="text-sm text-gray-500">
                  {upcomingEvents.length} found
                </span>
              )}
            </div>


            {/* Loading */}
            {loading ? (

              <div className="rounded-xl bg-[#5E3B8C]/5 p-10 text-center">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#5E3B8C]/20 border-t-[#5E3B8C]" />

                <p className="mt-4 text-sm font-semibold text-[#5E3B8C]">
                  Loading events...
                </p>
              </div>

            ) : error ? (

              /* Error */
              <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
                <p className="text-sm text-red-600">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    fetchEvents({
                      ...(startDate && { startDate }),
                      ...(endDate && { endDate }),
                    })
                  }
                  className="mt-4 font-bold text-[#5E3B8C] underline"
                >
                  Try Again
                </button>
              </div>

            ) : upcomingEvents.length === 0 ? (

              /* No Upcoming Events */
              <div className="rounded-xl border border-dashed border-[#5E3B8C]/20 bg-[#5E3B8C]/5 px-6 py-14 text-center">

                <div className="text-4xl">📅</div>

                <h3 className="mt-4 text-xl font-bold text-[#2D2040]">
                  No Upcoming Events
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  There are currently no upcoming events for this date range.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#5E3B8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#4B2D73]"
                >
                  View Upcoming Events
                </button>

              </div>

            ) : (

              /* Map Upcoming Event Cards */
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                  />
                ))}

              </div>
            )}

          </div>


          {/* Compact Calendar Section */}
          <div className="border-t border-gray-100 pt-8">

            <div className="mb-5">
              <h3 className="text-xl font-bold text-[#2D2040]">
                Event Calendar
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Quick view of your upcoming events.
              </p>
            </div>

          <EventCalendar
  events={events}
  compact={true}
/>

          </div>

        </div>
      </section>

    </main>
  );
};

export default Home;
