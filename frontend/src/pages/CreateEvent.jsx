
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";
import EventForm from "../components/EventForm";

const CreateEvent = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateEvent = async (formData, image) => {
    try {
      setLoading(true);
      setError("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (image) {
        data.append("image", image);
      }

      const response = await api.post("/events", data);

      alert(response.data.message || "Event created successfully!");

      navigate("/admin/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create event. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-[#2D2040] sm:text-4xl">
              Create New Event
            </h1>

            <p className="mt-2 text-gray-500">
              Add a new event to your event schedule.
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

        {/* Error Message */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            <span className="text-lg">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {/* Event Form Container */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">

          {/* Form Header */}
          <div className="bg-[#5E3B8C] px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F6C445] text-2xl">
                📅
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  Event Information
                </h2>

                <p className="mt-1 text-sm text-purple-100">
                  Fill in the details below to create your event.
                </p>
              </div>
            </div>
          </div>

          {/* Existing EventForm */}
          <div className="p-5 sm:p-8">
            <EventForm
              onSubmit={handleCreateEvent}
              loading={loading}
              submitLabel="Create Event"
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default CreateEvent;
