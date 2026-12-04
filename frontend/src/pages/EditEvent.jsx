
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import EventForm from "../components/EventForm";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing event details
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/events/${id}`);

        // Adjust this if your backend uses a different response structure
        setEvent(response.data.event);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to fetch event details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // Update event
  const handleUpdateEvent = async (formData, image) => {
    try {
      setUpdating(true);
      setError("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      // Image is optional while editing
      if (image) {
        data.append("image", image);
      }

      const response = await api.put(`/events/${id}`, data);

      alert(response.data.message || "Event updated successfully!");

      navigate("/admin/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update event. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-[#2D2040] sm:text-4xl">
              Edit Event
            </h1>

            <p className="mt-2 text-gray-500">
              Update your event information.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#5E3B8C] bg-white px-5 py-2.5 font-semibold text-[#5E3B8C] transition hover:bg-purple-50"
          >
            <span>←</span>
            Back to Dashboard
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center rounded-xl bg-white py-20 shadow-sm">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-[#5E3B8C]" />

            <p className="mt-4 font-medium text-gray-500">
              Loading event details...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && !event && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
            <div className="mb-3 text-4xl">⚠️</div>

            <h2 className="text-xl font-bold text-red-700">
              Unable to Load Event
            </h2>

            <p className="mt-2 text-red-600">
              {error}
            </p>

            <Link
              to="/admin/dashboard"
              className="mt-6 inline-flex rounded-lg bg-[#5E3B8C] px-6 py-3 font-semibold text-white transition hover:bg-[#4b2e70]"
            >
              Back to Dashboard
            </Link>
          </div>
        )}

        {/* Event Form */}
        {!loading && event && (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">

            {/* Form Header */}
            <div className="bg-[#5E3B8C] px-6 py-6 sm:px-8">
              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F6C445] text-2xl">
                  ✏️
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Update Event Information
                  </h2>

                  <p className="mt-1 text-sm text-purple-100">
                    Modify the details of your existing event.
                  </p>
                </div>

              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mx-5 mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600 sm:mx-8">
                <span className="text-lg">⚠️</span>
                <p>{error}</p>
              </div>
            )}

            {/* Existing EventForm */}
            <div className="p-5 sm:p-8">
              <EventForm
                initialData={event}
                onSubmit={handleUpdateEvent}
                loading={updating}
                submitLabel="Update Event"
              />
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default EditEvent;
