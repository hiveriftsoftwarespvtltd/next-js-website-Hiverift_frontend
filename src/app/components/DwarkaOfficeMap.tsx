import { ExternalLink, MapPin, Navigation } from "lucide-react";

export const DWARKA_OFFICE_MAP_CONFIG = {
  title: "HIVERIFT SOFTWARES PRIVATE LIMITED",
  address: "A-49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi, Delhi 110077",
  coords: {
    lat: 28.5750826,
    lng: 77.0709558,
  },
  placeId: "ChIJmdKlV8AI-qwRPpSYc4R-ARE",
  embedUrl:
    "https://www.google.com/maps?q=28.5750826,77.0709558+(HIVERIFT+SOFTWARES+PRIVATE+LIMITED)&z=16&output=embed",
  placeUrl:
    "https://www.google.com/maps/search/?api=1&query=28.5750826,77.0709558&query_place_id=ChIJmdKlV8AI-qwRPpSYc4R-ARE",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=28.5750826,77.0709558&destination_place_id=ChIJmdKlV8AI-qwRPpSYc4R-ARE",
} as const;

interface DwarkaOfficeMapProps {
  variant?: "light" | "dark";
  accent?: "emerald" | "cobalt";
  className?: string;
}

/**
 * Lightweight, zero-JS-overhead Google Maps embed pinned to HiveRift's verified
 * Sector 8, Dwarka office with one-click directions via the verified Place ID.
 */
export function DwarkaOfficeMap({
  variant = "light",
  accent = "emerald",
  className = "",
}: DwarkaOfficeMapProps) {
  const isDark = variant === "dark";
  const isCobalt = accent === "cobalt";

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border ${
        isDark
          ? "border-slate-800 bg-slate-900 text-slate-100"
          : "border-slate-200 bg-white text-slate-900 shadow-xs"
      } ${className}`.trim()}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 ${
          isDark ? "border-slate-800 bg-slate-900/90" : "border-slate-200 bg-slate-50/80"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <MapPin
            size={16}
            className={`shrink-0 ${
              isCobalt
                ? isDark
                  ? "text-[#93c5fd]"
                  : "text-[#3452ff]"
                : isDark
                  ? "text-emerald-400"
                  : "text-emerald-700"
            }`}
          />
          <div className="min-w-0">
            <p
              className={`truncate text-xs font-bold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {DWARKA_OFFICE_MAP_CONFIG.title}
            </p>
            <p
              className={`truncate text-[11px] ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Sector 8, Dwarka, New Delhi 110077
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={DWARKA_OFFICE_MAP_CONFIG.placeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isDark
                ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>View Map</span>
            <ExternalLink size={12} />
          </a>

          <a
            href={DWARKA_OFFICE_MAP_CONFIG.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition-colors ${
              isCobalt
                ? "bg-[#3452ff] hover:bg-[#2440eb]"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            <Navigation size={12} />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Zero-JS iframe embed preserves Mobile LCP/PageSpeed while showing interactive map */}
      <iframe
        title={`${DWARKA_OFFICE_MAP_CONFIG.title} - Sector 8, Dwarka, New Delhi`}
        src={DWARKA_OFFICE_MAP_CONFIG.embedUrl}
        width="100%"
        height={280}
        className="block h-[260px] w-full border-0 sm:h-[280px]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

