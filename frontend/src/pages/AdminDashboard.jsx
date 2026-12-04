
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import EventCard from "../components/EventCard";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/events");

        setEvents(response.data.events);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to fetch events"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Delete event
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/events/${id}`);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event.id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete event"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Heading */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-[#2D2040] sm:text-4xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your scheduled events
            </p>
          </div>

          <Link
            to="/admin/events/create"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5E3B8C] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#4b2e70] hover:shadow-lg"
          >
            <span className="text-xl">+</span>
            Create Event
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center rounded-xl bg-white py-20 shadow-sm">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-[#5E3B8C]"></div>

            <p className="mt-4 font-medium text-gray-500">
              Loading events...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Events Section */}
        {!loading && !error && (
          <>
            {/* Section Heading */}
            <div className="mb-6 flex flex-col gap-2 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-bold text-[#2D2040]">
                All Events
              </h2>

              <span className="w-fit rounded-full bg-[#F6C445] px-4 py-1.5 text-sm font-bold text-[#2D2040]">
                {events.length} Events
              </span>
            </div>

            {/* Empty State */}
            {events.length === 0 ? (
              <div className="rounded-xl border border-dashed border-purple-200 bg-white px-5 py-16 text-center shadow-sm">

                <div className="mb-4 text-5xl">
                  📅
                </div>

                <h2 className="text-2xl font-bold text-[#2D2040]">
                  No Events Found
                </h2>

                <p className="mt-2 text-gray-500">
                  Create your first event to get started.
                </p>

                <Link
                  to="/admin/events/create"
                  className="mt-6 inline-flex rounded-lg bg-[#5E3B8C] px-6 py-3 font-semibold text-white transition hover:bg-[#4b2e70]"
                >
                  Create Your First Event
                </Link>
              </div>
            ) : (
              /* Events Grid */
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {events.map((event) => (
                  <div
                    key={event.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    {/* Event Card */}
                    <div className="flex-1">
                      <EventCard event={event} />
                    </div>

                    {/* Admin Actions */}
                    <div className="flex gap-3 border-t border-gray-100 bg-gray-50 p-4">

                      <Link
                        to={`/admin/events/edit/${event.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#5E3B8C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4b2e70]"
                      >
                        <span>✏️</span>
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(event.id)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <span>🗑️</span>
                        Delete
                      </button>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
