import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MLMap, Marker } from "maplibre-gl";
import { RotateCcw } from "lucide-react";
import { INDIA_EVENT_CITIES } from "@/lib/venues-data";

export interface VenueMapProps {
  active: number | null;
  hovered: number | null;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
  onResetView?: () => void;
}

const INDIA_CENTER: [number, number] = [78.2, 21.6];
const INDIA_ZOOM = 4.15;

/** Directional label placement prevents Rajasthan clusters (Jaipur/Jodhpur/Udaipur) from colliding. */
const LABEL_PLACEMENT: Record<string, "top" | "right" | "left" | "bottom"> = {
  delhi: "top",
  jaipur: "right",
  jodhpur: "left",
  udaipur: "bottom",
  indore: "right",
  mumbai: "left",
  bengaluru: "right",
};

function applyEditorialIndiaPalette(map: MLMap) {
  const style = map.getStyle();
  if (!style?.layers) return;

  for (const layer of style.layers) {
    const id = layer.id.toLowerCase();
    try {
      // Hide noisy roads, highways, rails, POIs and cluttered sub-city text labels
      if (
        id.includes("road") ||
        id.includes("highway") ||
        id.includes("tunnel") ||
        id.includes("bridge") ||
        id.includes("rail") ||
        id.includes("aeroway") ||
        id.includes("poi") ||
        id.includes("building") ||
        id.includes("housenumber")
      ) {
        map.setLayoutProperty(layer.id, "visibility", "none");
        continue;
      }

      if (layer.type === "background") {
        // Warm Linen land ground
        map.setPaintProperty(layer.id, "background-color", "#E3D6BE");
      } else if (layer.type === "fill") {
        if (id.includes("water")) {
          // Paper water canvas for crisp editorial contrast
          map.setPaintProperty(layer.id, "fill-color", "#F4F0E8");
        } else {
          map.setPaintProperty(layer.id, "fill-color", "#E3D6BE");
        }
      } else if (layer.type === "line") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "line-color", "#EAE3D5");
        } else if (id.includes("boundary") || id.includes("border")) {
          const isCountry = id.includes("country") || id.includes("2") || id.includes("national");
          map.setPaintProperty(
            layer.id,
            "line-color",
            isCountry ? "rgba(37, 42, 35, 0.56)" : "rgba(74, 80, 70, 0.28)",
          );
        }
      } else if (layer.type === "symbol") {
        // Hide all base map text layers so only the seven Diamond city markers lead cleanly
        map.setLayoutProperty(layer.id, "visibility", "none");
      }
    } catch {
      // Ignore layers whose paint spec does not accept a given property
    }
  }
}

/** Real geographic India map (MapLibre GL + OpenFreeMap vector tiles, OSM data). Browser-only; load lazily. */
export default function VenueMap({
  active,
  hovered,
  onSelect,
  onHover,
  onResetView,
}: VenueMapProps) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const callbacksRef = useRef({ onSelect, onHover });
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    callbacksRef.current = { onSelect, onHover };
  }, [onSelect, onHover]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const ml = await import("maplibre-gl");
        const worker = (await import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url")).default;
        ml.setWorkerUrl(worker);
        if (cancelled || !box.current) return;

        const m = new ml.Map({
          container: box.current,
          style: "https://tiles.openfreemap.org/styles/positron",
          center: INDIA_CENTER,
          zoom: INDIA_ZOOM,
          minZoom: 3.6,
          maxZoom: 6.5,
          cooperativeGestures: true,
          attributionControl: { compact: false },
        });

        m.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");

        m.on("style.load", () => {
          applyEditorialIndiaPalette(m);
        });

        markers.current = INDIA_EVENT_CITIES.map((city, idx) => {
          const placement = LABEL_PLACEMENT[city.id] ?? "right";
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `venue-pin-btn venue-pin--${placement}`;
          btn.setAttribute("aria-label", `${city.number} ${city.displayLabel}, ${city.state}`);
          btn.dataset["cityId"] = city.id;

          const badge = document.createElement("span");
          badge.className = "venue-pin-dot";
          badge.textContent = city.number;
          badge.setAttribute("aria-hidden", "true");

          const label = document.createElement("span");
          label.className = "venue-pin-label";
          label.textContent = city.name;

          btn.appendChild(badge);
          btn.appendChild(label);

          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            callbacksRef.current.onSelect(idx);
          });
          btn.addEventListener("mouseenter", () => callbacksRef.current.onHover(idx));
          btn.addEventListener("mouseleave", () => callbacksRef.current.onHover(null));
          btn.addEventListener("focus", () => callbacksRef.current.onHover(idx));
          btn.addEventListener("blur", () => callbacksRef.current.onHover(null));

          return new ml.Marker({ element: btn, anchor: "center" })
            .setLngLat([city.lon, city.lat])
            .addTo(m);
        });

        map.current = m;
      } catch {
        if (!cancelled) setMapFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      markers.current.forEach((mk) => mk.remove());
      markers.current = [];
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    markers.current.forEach((mk, i) => {
      const el = mk.getElement();
      const isActive = active === i;
      const isHovered = hovered === i;
      el.classList.toggle("is-active", isActive);
      el.classList.toggle("is-hovered", isHovered);
      el.setAttribute("aria-pressed", String(isActive));
      el.style.zIndex = isActive ? "30" : isHovered ? "20" : "10";
    });
  }, [active, hovered]);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (active === null) {
      if (reduced) {
        m.jumpTo({ center: INDIA_CENTER, zoom: INDIA_ZOOM });
      } else {
        m.easeTo({
          center: INDIA_CENTER,
          zoom: INDIA_ZOOM,
          duration: 700,
          essential: true,
        });
      }
      return;
    }
    const city = INDIA_EVENT_CITIES[active];
    if (!city) return;
    // Keep zoom gentle (4.7) so surrounding context and Indian geography stay clearly legible
    const targetLon = INDIA_CENTER[0] * 0.42 + city.lon * 0.58;
    const targetLat = INDIA_CENTER[1] * 0.35 + city.lat * 0.65;
    if (reduced) {
      m.jumpTo({ center: [targetLon, targetLat], zoom: 4.75 });
    } else {
      m.easeTo({
        center: [targetLon, targetLat],
        zoom: 4.75,
        duration: 750,
        essential: true,
      });
    }
  }, [active]);

  const highlightedIndex = hovered ?? active;
  const highlightedCity = highlightedIndex !== null ? INDIA_EVENT_CITIES[highlightedIndex] : null;

  if (mapFailed) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#EDE5D6] p-6 text-[#252A23]">
        <p className="eyebrow text-[#9E7832]">Selected Event Cities · India</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INDIA_EVENT_CITIES.map((city, i) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={active === i}
              className={`border px-4 py-3 text-left transition-colors ${
                active === i
                  ? "border-[#9E7832] bg-[#FAF8F3] text-[#161915]"
                  : "border-[#252A23]/15 bg-[#F4F0E8] text-[#252A23] hover:border-[#9E7832]"
              }`}
            >
              <span className="t-num block text-[#9E7832]">{city.number}</span>
              <span className="font-display text-lg">{city.displayLabel}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-[#4A5046]">
          Interactive map unavailable in this browser environment.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full" data-testid="venues-india-map">
      <div ref={box} className="h-full w-full" />

      {/* Top-left reset control when focused on a single city */}
      {active !== null ? (
        <button
          type="button"
          onClick={() => {
            onResetView?.();
            map.current?.easeTo({
              center: INDIA_CENTER,
              zoom: INDIA_ZOOM,
              duration: 700,
              essential: true,
            });
          }}
          className="absolute left-3 top-3 z-10 inline-flex min-h-[44px] items-center gap-2 border border-[#252A23]/20 bg-[#FAF8F3]/95 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.1em] text-[#252A23] backdrop-blur-sm transition-colors hover:border-[#9E7832] hover:text-[#9E7832] sm:left-4 sm:top-4"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          All seven cities
        </button>
      ) : null}

      {/* Editorial info panel on hover or selection */}
      {highlightedCity ? (
        <div
          aria-live="polite"
          data-testid="venue-map-city-info"
          className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 border border-[#252A23]/18 bg-[#FAF8F3]/95 px-3.5 py-3 text-[#252A23] shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-[320px] sm:px-4 sm:py-3.5"
        >
          <div className="flex items-center gap-2.5">
            <span className="t-num text-[#9E7832]">{highlightedCity.number}</span>
            <span aria-hidden="true" className="h-px w-4 bg-[#252A23]/22" />
            <span className="eyebrow text-[#4A5046]">{highlightedCity.state}</span>
          </div>
          <p className="mt-1 font-display text-[19px] leading-tight text-[#161915] sm:mt-1.5 sm:text-[21px]">
            {highlightedCity.displayLabel}
          </p>
          <p className="mt-1 text-[12.5px] leading-[1.48] text-[#4A5046] sm:mt-1.5 sm:text-[13px] sm:leading-[1.5]">
            {highlightedCity.note}
          </p>
        </div>
      ) : null}
    </div>
  );
}
