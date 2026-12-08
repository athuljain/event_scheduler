
import { useState } from "react";
import api from "../services/api";

const AddCategoryCard = ({ onClose, onCategoryCreated }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/categories", {
        name: name.trim(),
        description: description.trim() || undefined,
      });

      setSuccess("Category created successfully!");

      if (onCategoryCreated) {
        onCategoryCreated(
          response.data.category || response.data
        );
      }

      setName("");
      setDescription("");

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create category."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between bg-[#5E3B8C] px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F6C445]">
              Category Management
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Add New Category
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-white transition hover:text-[#F6C445]"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Category Name */}
          <div>
            <label
              htmlFor="categoryName"
              className="mb-2 block text-sm font-semibold text-[#2D2040]"
            >
              Category Name <span className="text-red-500">*</span>
            </label>

            <input
              id="categoryName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Example: Technology"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#5E3B8C] focus:bg-white focus:ring-4 focus:ring-[#5E3B8C]/10"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="categoryDescription"
              className="mb-2 block text-sm font-semibold text-[#2D2040]"
            >
              Description
            </label>

            <textarea
              id="categoryDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter category description..."
              rows={4}
              className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#5E3B8C] focus:bg-white focus:ring-4 focus:ring-[#5E3B8C]/10"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-[#5E3B8C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b2e70] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating..." : "Create Category"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryCard;
