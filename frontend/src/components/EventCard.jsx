
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API_BASE_URL = API_URL.replace(/\/api\/?$/, "");

const EventCard = ({ event }) => {
  const imageUrl = event.image
    ? event.image.startsWith("http")
      ? event.image
      : `${API_BASE_URL}${event.image}`
    : null;

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const formatTime = (time) => {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Category relation returned by the backend
  const categoryName =
    event.category?.name || event.categoryName || "Uncategorized";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#5E3B8C]/10 bg-white shadow-[0_5px_25px_rgba(94,59,140,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(94,59,140,0.15)]">

      {/* Event Image */}
      <div className="relative h-52 overflow-hidden bg-[#5E3B8C]/5 sm:h-56">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={event.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#5E3B8C] to-[#8060A9]">
            <span className="text-5xl">📅</span>
          </div>
        )}

        {/* Event Mode Badge */}
        <span
          className={`absolute right-4 top-4 rounded-full px-4 py-1.5 text-xs font-bold capitalize shadow-sm ${
            event.mode?.toLowerCase() === "online"
              ? "bg-[#F6C445] text-[#5E3B8C]"
              : "bg-white text-[#5E3B8C]"
          }`}
        >
          {event.mode}
        </span>
      </div>

      {/* Event Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Category */}
        <div className="mb-3">
          <span className="inline-flex rounded-full bg-[#F6C445]/20 px-3 py-1 text-xs font-bold text-[#5E3B8C]">
            {categoryName}
          </span>
        </div>

        {/* Event Title */}
        <h3 className="line-clamp-2 text-xl font-extrabold leading-snug text-[#2D2040] transition group-hover:text-[#5E3B8C]">
          {event.title}
        </h3>

        {/* Event Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
          {event.description || "No description available"}
        </p>

        <div className="my-5 border-t border-gray-100" />

        <div className="mt-auto space-y-4">

          {/* Organizer */}
          {event.organizer && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6C445]/20 text-lg">
                👤
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Organizer
                </p>

                <p className="mt-1 break-words text-sm font-bold text-[#5E3B8C]">
                  {event.organizer}
                </p>
              </div>
            </div>
          )}

          {/* Date */}
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6C445]/20 text-lg">
              📅
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Date
              </p>

              <p className="mt-1 text-sm font-bold text-[#5E3B8C]">
                {formatDate(event.event_date)}
              </p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6C445]/20 text-lg">
              🕒
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Time
              </p>

              <p className="mt-1 text-sm font-bold text-[#5E3B8C]">
                {formatTime(event.start_time)} - {formatTime(event.end_time)}
              </p>
            </div>
          </div>

          {/* Venue */}
          {event.venue && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6C445]/20 text-lg">
                📍
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Venue
                </p>

                <p className="mt-1 break-words text-sm font-bold text-[#5E3B8C]">
                  {event.venue}
                </p>
              </div>
            </div>
          )}

        </div>

        <div className="mt-6 h-1 w-12 rounded-full bg-[#F6C445] transition-all duration-300 group-hover:w-20" />
      </div>
    </article>
  );
};

export default EventCard;
