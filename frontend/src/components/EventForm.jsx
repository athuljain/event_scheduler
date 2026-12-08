import { useEffect, useState } from "react";

import api from "../services/api";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API_BASE_URL = API_URL.replace(/\/api\/?$/, "");

const EventForm = ({
  onSubmit,
  loading = false,
  initialData = null,
  submitLabel = "Create Event",
}) => {
  // Form state
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    event_date: initialData?.event_date || "",
    start_time: initialData?.start_time?.slice(0, 5) || "",
    end_time: initialData?.end_time?.slice(0, 5) || "",
    description: initialData?.description || "",
    venue: initialData?.venue || "",
    mode: initialData?.mode || "offline",
    organizer: initialData?.organizer || "",
    category_id: String(
      initialData?.categoryId ?? initialData?.category_id ?? ""
    ),
  });

  // Category state
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");

  // Fetch categories belonging to the logged-in admin
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoryError("");

        const response = await api.get("/categories");

        setCategories(response.data.categories || []);
      } catch (error) {
        setCategoryError(
          error.response?.data?.message ||
            "Unable to load categories."
        );
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Image state
  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState(
    initialData?.image
      ? initialData.image.startsWith("http")
        ? initialData.image
        : `${API_BASE_URL}${initialData.image}`
      : ""
  );

  // Validation error state
  const [validationError, setValidationError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setValidationError(
        "Only JPG, PNG and WEBP images are allowed."
      );
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setValidationError(
        "Image size must be less than 5 MB."
      );
      e.target.value = "";
      return;
    }

    setValidationError("");
    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setValidationError("");

    if (
      formData.start_time &&
      formData.end_time <= formData.start_time
    ) {
      setValidationError(
        "End time must be after start time."
      );
      return;
    }

    if (!initialData?.image && !image) {
      setValidationError(
        "Please select an event image."
      );
      return;
    }

    try {
      await onSubmit(formData, image);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#5E3B8C] focus:bg-white focus:ring-4 focus:ring-[#5E3B8C]/10";

  const labelClasses =
    "mb-2 block text-sm font-semibold text-[#2D2040]";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-[#5E3B8C]/10 bg-white shadow-[0_10px_40px_rgba(94,59,140,0.08)]"
    >
      {/* Form Header */}
      <div className="border-b border-white/10 bg-[#5E3B8C] px-5 py-6 sm:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6C445]">
          Event Management
        </span>

        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          {submitLabel}
        </h2>

        <p className="mt-2 text-sm leading-6 text-white/75">
          Fill in the event details below to schedule your event.
        </p>
      </div>

      {/* Form Body */}
      <div className="space-y-6 p-5 sm:p-8">
        {/* Validation Error */}
        {validationError && (
          <div
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            role="alert"
          >
            {validationError}
          </div>
        )}

        {/* Event Title */}
        <div>
          <label htmlFor="title" className={labelClasses}>
            Event Title <span className="text-red-500">*</span>
          </label>

          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter event title"
            className={inputClasses}
            required
          />
        </div>

        {/* Organizer */}
        <div>
          <label htmlFor="organizer" className={labelClasses}>
            Organizer
          </label>

          <input
            id="organizer"
            type="text"
            name="organizer"
            value={formData.organizer}
            onChange={handleChange}
            placeholder="Enter organizer name"
            className={inputClasses}
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category_id" className={labelClasses}>
            Event Category
          </label>

          <select
            id="category_id"
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            className={inputClasses}
            disabled={categoriesLoading}
          >
            <option value="">
              {categoriesLoading
                ? "Loading categories..."
                : "Select a category (optional)"}
            </option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {categoryError && (
            <p className="mt-2 text-sm text-red-600">
              {categoryError}
            </p>
          )}

         
        </div>

        {/* Date */}
        <div>
          <label htmlFor="event_date" className={labelClasses}>
            Event Date <span className="text-red-500">*</span>
          </label>

          <input
            id="event_date"
            type="date"
            name="event_date"
            value={formData.event_date}
            onChange={handleChange}
            className={inputClasses}
            required
          />
        </div>

        {/* Time Fields */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="start_time" className={labelClasses}>
              Start Time <span className="text-red-500">*</span>
            </label>

            <input
              id="start_time"
              type="time"
              name="start_time"
              value={formData.start_time}
              onChange={handleChange}
              className={inputClasses}
              required
            />
          </div>

          <div>
            <label htmlFor="end_time" className={labelClasses}>
              End Time <span className="text-red-500">*</span>
            </label>

            <input
              id="end_time"
              type="time"
              name="end_time"
              value={formData.end_time}
              onChange={handleChange}
              className={inputClasses}
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className={labelClasses}>
            Event Description
          </label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description..."
            rows={4}
            className={`${inputClasses} resize-y`}
          />
        </div>

        {/* Venue and Mode */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="venue" className={labelClasses}>
              Event Venue
            </label>

            <input
              id="venue"
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder="Enter event venue"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="mode" className={labelClasses}>
              Event Mode
            </label>

            <select
              id="mode"
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="offline">Offline</option>
              <option value="online">Online</option>
            </select>
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label htmlFor="image" className={labelClasses}>
            Event Image <span className="text-red-500">*</span>
          </label>

          <div className="rounded-xl border-2 border-dashed border-[#5E3B8C]/20 bg-[#5E3B8C]/5 p-5 transition hover:border-[#5E3B8C]/50">
            <input
              id="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              required={!initialData?.image}
              className="block w-full cursor-pointer text-sm text-gray-600 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#5E3B8C] file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white hover:file:bg-[#4B2D73]"
            />

            <p className="mt-3 text-xs text-gray-500">
              Supported formats: JPG, PNG, WEBP. Maximum size: 5 MB.
            </p>
          </div>
        </div>

        {/* Image Preview */}
        {preview && (
          <div className="overflow-hidden rounded-xl border border-[#5E3B8C]/10 bg-gray-50 p-4">
            <p className="mb-3 text-sm font-semibold text-[#2D2040]">
              Image Preview
            </p>

            <img
              src={preview}
              alt="Event preview"
              className="max-h-64 w-full rounded-lg object-cover sm:w-auto sm:max-w-md"
            />
          </div>
        )}

        {/* Submit Button */}
        <div className="border-t border-gray-100 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5E3B8C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#4B2D73] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#5E3B8C]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto sm:min-w-48"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Please wait...
              </>
            ) : (
              <>
                {submitLabel}
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default EventForm;