
import { useCallback, useEffect, useState } from "react";

import api from "../services/api";
import EventCard from "../components/EventCard";

const Home = () => {
  const [events, setEvents] = useState([]);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch events from backend
  const fetchEvents = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/events", {
        params: filters,
      });

      setEvents(response.data.events);
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message || "Unable to load events"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial event loading
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Apply date filters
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

  // Clear filters
  const clearFilters = () => {
    setStartDate("");
    setEndDate("");
    fetchEvents();
  };

  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-3xl bg-[#5E3B8C] px-6 py-12 shadow-xl sm:px-10 sm:py-16 lg:px-16 lg:py-20">

            {/* Decorative background elements */}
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
                className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#F6C445] px-6 py-3.5 text-sm font-bold text-[#5E3B8C] shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#ffda70] focus:outline-none focus:ring-4 focus:ring-[#F6C445]/40"
              >
                Explore Events
                <span className="ml-2" aria-hidden="true">→</span>
              </a>

            </div>

            {/* Decorative yellow circle */}
            <div className="pointer-events-none absolute -bottom-16 -right-10 hidden h-64 w-64 rounded-full border-[28px] border-[#F6C445]/20 lg:block" />

          </div>
        </div>
      </section>

      {/* Events Section */}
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
                Explore all scheduled events and find something exciting.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F6C445]/20 px-5 py-2.5 text-sm font-bold text-[#5E3B8C]">
              <span className="h-2 w-2 rounded-full bg-[#5E3B8C]" />
              {events.length} Events
            </div>

          </div>

          {/* Date Filter */}
          <form
            onSubmit={handleFilter}
            className="mb-10 rounded-2xl border border-[#5E3B8C]/10 bg-white p-5 shadow-[0_8px_30px_rgba(94,59,140,0.07)] sm:p-6"
          >
            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#2D2040]">
                Find Events by Date
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Select a date range to filter available events.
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
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#5E3B8C] focus:bg-white focus:ring-4 focus:ring-[#5E3B8C]/10"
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
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || undefined}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#5E3B8C] focus:bg-white focus:ring-4 focus:ring-[#5E3B8C]/10"
                />
              </div>

              {/* Apply Filter */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#5E3B8C] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#4B2D73] focus:outline-none focus:ring-4 focus:ring-[#5E3B8C]/20 sm:w-auto"
              >
                Apply Filter
              </button>

              {/* Clear Filter */}
              <button
                type="button"
                onClick={clearFilters}
                className="w-full rounded-xl border border-[#F6C445] bg-[#F6C445]/20 px-6 py-3 text-sm font-bold text-[#5E3B8C] transition duration-300 hover:bg-[#F6C445] focus:outline-none focus:ring-4 focus:ring-[#F6C445]/30 sm:w-auto"
              >
                Clear
              </button>

            </div>
          </form>

          {/* Events Content */}
          {loading ? (

            <div
              className="flex min-h-64 flex-col items-center justify-center rounded-2xl bg-[#5E3B8C]/5"
              role="status"
              aria-live="polite"
            >
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#5E3B8C]/20 border-t-[#5E3B8C]" />

              <p className="mt-4 text-sm font-semibold text-[#5E3B8C]">
                Loading events...
              </p>
            </div>

          ) : error ? (

            <div
              className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center"
              role="alert"
            >
              <h3 className="text-lg font-bold text-red-700">
                Something went wrong
              </h3>

              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>

              <button
                onClick={() => fetchEvents()}
                className="mt-5 rounded-xl bg-[#5E3B8C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4B2D73]"
              >
                Try Again
              </button>
            </div>

          ) : events.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-[#5E3B8C]/20 bg-[#5E3B8C]/5 px-6 py-16 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F6C445]/30 text-3xl">
                📅
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#2D2040]">
                No Events Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your date filters to find events.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-[#5E3B8C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4B2D73]"
              >
                View All Events
              </button>

            </div>

          ) : (

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              ))}

            </div>

          )}

        </div>
      </section>

    </main>
  );
};

export default Home;
