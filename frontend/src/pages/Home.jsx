
import { useCallback, useEffect, useMemo, useState } from "react";

import api from "../services/api";
import EventCard from "../components/EventCard";
import EventCalendar from "../components/EventCalendar";

const Home = () => {
  // Events state
  const [events, setEvents] = useState([]);

  // Global categories state
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");

  // Filter states
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Fetch all public events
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
        err.response?.data?.message || "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch all globally available categories
  const fetchCategories = useCallback(async () => {
    try {
      setCategoriesLoading(true);
      setCategoryError("");

      const response = await api.get("/categories");

      const fetchedCategories = response.data.categories;

      setCategories(
        Array.isArray(fetchedCategories)
          ? fetchedCategories
          : []
      );
    } catch (err) {
      console.error("Fetch categories error:", err);

      setCategoryError(
        err.response?.data?.message ||
          "Unable to load categories."
      );
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  // Fetch events when Home page loads
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Fetch categories independently when Home page loads
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Apply upcoming date and category filters
  const upcomingEvents = useMemo(() => {
    const today = getTodayDate();

    return events.filter((event) => {
      if (!event.event_date) return false;

      const eventDate = String(event.event_date).slice(0, 10);

      // Show only today's and future events
      const isUpcoming = eventDate >= today;

      // Match selected global category
      const matchesCategory =
        selectedCategory === "all" ||
        String(event.category?.id) === selectedCategory;

      return isUpcoming && matchesCategory;
    });
  }, [events, selectedCategory]);

  // Apply date filter
  const handleFilter = (e) => {
    e.preventDefault();

    if (startDate && endDate && startDate > endDate) {
      setError("Start date cannot be after end date.");
      return;
    }

    fetchEvents({
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setStartDate("");
    setEndDate("");
    setSelectedCategory("all");

    fetchEvents();
  };

  return (
    <main className="min-h-screen bg-white">

      {/* ================= HERO SECTION ================= */}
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

      {/* ================= UPCOMING EVENTS ================= */}
      <section
        id="upcoming-events"
        className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E3B8C]">
                What's coming up
              </span>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2D2040] sm:text-4xl">
                Upcoming Events
              </h2>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Explore events by date and category.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F6C445]/20 px-5 py-2.5 text-sm font-bold text-[#5E3B8C]">
              <span className="h-2 w-2 rounded-full bg-[#5E3B8C]" />
              {upcomingEvents.length} Events
            </div>

          </div>

          {/* ================= FILTERS ================= */}
          <form
            onSubmit={handleFilter}
            className="mb-8 rounded-2xl border border-[#5E3B8C]/10 bg-white p-5 shadow-[0_8px_30px_rgba(94,59,140,0.07)] sm:p-6"
          >

            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#2D2040]">
                Find Events
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Filter events by date range and category.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {/* Global Category Filter */}
              <div>
                <label
                  htmlFor="categoryFilter"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Category
                </label>

                <select
                  id="categoryFilter"
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value)
                  }
                  disabled={categoriesLoading}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#5E3B8C] focus:ring-4 focus:ring-[#5E3B8C]/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="all">
                    {categoriesLoading
                      ? "Loading categories..."
                      : "All Categories"}
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category.id}
                      value={String(category.id)}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>

                {categoryError && (
                  <div className="mt-2">
                    <p className="text-xs text-red-600">
                      {categoryError}
                    </p>

                    <button
                      type="button"
                      onClick={fetchCategories}
                      className="mt-1 text-xs font-semibold text-[#5E3B8C] underline"
                    >
                      Retry loading categories
                    </button>
                  </div>
                )}
              </div>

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

              {/* Filter Buttons */}
              <div className="flex flex-col justify-end gap-2 sm:flex-row">

                <button
                  type="submit"
                  className="rounded-xl bg-[#5E3B8C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4B2D73]"
                >
                  Apply Dates
                </button>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-xl border border-[#F6C445] bg-[#F6C445]/20 px-5 py-3 text-sm font-bold text-[#5E3B8C] transition hover:bg-[#F6C445]"
                >
                  Clear
                </button>

              </div>

            </div>
          </form>

          {/* ================= EVENTS LIST ================= */}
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

            {loading ? (

              <div className="rounded-xl bg-[#5E3B8C]/5 p-10 text-center">

                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#5E3B8C]/20 border-t-[#5E3B8C]" />

                <p className="mt-4 text-sm font-semibold text-[#5E3B8C]">
                  Loading events...
                </p>

              </div>

            ) : error ? (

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

              <div className="rounded-xl border border-dashed border-[#5E3B8C]/20 bg-[#5E3B8C]/5 px-6 py-14 text-center">

                <div className="text-4xl">
                  📅
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#2D2040]">
                  No Upcoming Events
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  No events match your selected filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#5E3B8C] px-5 py-3 text-sm font-bold text-white hover:bg-[#4B2D73]"
                >
                  Clear Filters
                </button>

              </div>

            ) : (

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

          {/* ================= EVENT CALENDAR ================= */}
          <div className="border-t border-gray-100 pt-8">

            <div className="mb-5">
              <h3 className="text-xl font-bold text-[#2D2040]">
                Event Calendar
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Quick view of events matching your filters.
              </p>
            </div>

            <EventCalendar
              events={upcomingEvents}
              compact={true}
            />

          </div>

        </div>
      </section>

    </main>
  );
};

export default Home;
