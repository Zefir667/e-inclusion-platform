"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useLanguage } from "@/contexts/LanguageContext";

// Fix Leaflet default icon issues in Next.js
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
}

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: "custom-leaflet-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
};

const LOCATIONS_COORDS = [
  { id: 1, color: "#10b981", position: [51.129, 71.429] as [number, number] },
  { id: 2, color: "#10b981", position: [51.108, 71.439] as [number, number] },
  { id: 3, color: "#10b981", position: [51.125, 71.432] as [number, number] },
  { id: 4, color: "#f59e0b", position: [51.138, 71.415] as [number, number] },
  { id: 5, color: "#ef4444", position: [51.165, 71.425] as [number, number] },
];

// Helper component to change map view
function MapController({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15, { animate: true, duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

export default function MapComponent() {
  const { t } = useLanguage();
  const [activeLocation, setActiveLocation] = useState<[number, number] | null>(null);

  const locations = LOCATIONS_COORDS.map((loc, idx) => ({
    ...loc,
    title: t(`mapPage.locations.${idx}.title`),
    address: t(`mapPage.locations.${idx}.address`),
    type: t(`mapPage.locations.${idx}.type`),
    services: t(`mapPage.locations.${idx}.services`),
    status: t(`mapPage.locations.${idx}.status`),
  }));

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-6">
      
      {/* Sidebar with List of Locations */}
      <div className="w-full lg:w-1/3 flex flex-col gap-4 h-[400px] lg:h-full overflow-y-auto pr-2 custom-scrollbar">
        {locations.map((loc) => (
          <div 
            key={loc.id}
            className="bg-[var(--card)] border-2 border-[var(--border-color)] p-4 rounded-3xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer flex flex-col gap-3"
            onClick={() => setActiveLocation(loc.position)}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]">{loc.type}</span>
                <h3 className="font-extrabold text-lg text-[var(--foreground)] leading-tight">{loc.title}</h3>
              </div>
              <div 
                className="w-3 h-3 rounded-full mt-1 border-2 border-[var(--card)] shadow-sm shrink-0" 
                style={{ backgroundColor: loc.color }}
                title={loc.status}
              ></div>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-[var(--muted-fg)]">📍 {loc.address}</span>
              <span className="text-xs font-semibold text-[var(--foreground)]">♿ {loc.services}</span>
            </div>

            <button className="mt-2 text-xs font-black text-center py-2 rounded-xl border-2 border-[var(--border-color)] bg-[var(--muted)] hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/40 transition-colors">
              {t("mapPage.showOnMap")}
            </button>
          </div>
        ))}
      </div>

      {/* Map Container */}
      <div className="w-full lg:w-2/3 h-[500px] lg:h-full relative rounded-[2rem] overflow-hidden border-2 border-[var(--border-color)] shadow-sm">
        <MapContainer
          center={[51.135, 71.425]}
          zoom={13}
          className="w-full h-full z-0"
          style={{ height: "100%", width: "100%", minHeight: "500px" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapController center={activeLocation} />
          
          {locations.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              icon={createCustomIcon(marker.color)}
            >
              <Popup className="custom-popup">
                <div className="flex flex-col gap-2 p-1 min-w-[200px]">
                  <h3 className="font-extrabold text-base m-0 leading-tight text-gray-900">{marker.title}</h3>
                  <p className="text-xs m-0 text-gray-700"><strong>{t("mapPage.address")}:</strong> {marker.address}</p>
                  <p className="text-xs m-0 text-gray-700 mt-1 pb-2 border-b border-gray-200">{marker.services}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: marker.color }}></div>
                    <span className="text-xs font-bold text-gray-800">{marker.status}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend Overlay */}
        <div className="absolute bottom-4 left-4 z-[1000] bg-white p-3 rounded-2xl shadow-lg border-2 border-gray-100 flex flex-col gap-2 scale-90 origin-bottom-left">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{t("mapPage.legend.title")}</span>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#10b981] border-2 border-white shadow-sm"></div>
            <span className="text-xs font-bold text-gray-800">{t("mapPage.legend.full")}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#f59e0b] border-2 border-white shadow-sm"></div>
            <span className="text-xs font-bold text-gray-800">{t("mapPage.legend.partial")}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#ef4444] border-2 border-white shadow-sm"></div>
            <span className="text-xs font-bold text-gray-800">{t("mapPage.legend.none")}</span>
          </div>
        </div>
      </div>

    </div>
  );
}
