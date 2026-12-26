import { CircleMarker, MapContainer, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../ui/StatusBadge.jsx";
import Avatar from "../profile/Avatar.jsx";

function Recenter({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center?.length === 2) map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function ClickToPick({ onPick }) {
  useMapEvents({
    click(event) {
      onPick?.({ latitude: Number(event.latlng.lat.toFixed(6)), longitude: Number(event.latlng.lng.toFixed(6)) });
    },
  });
  return null;
}

export function MapPicker({ value, onChange, height = "360px", isCurrentLocation = false, locationAccuracy = null }) {
  const center = value?.latitude != null && value?.longitude != null
    ? [Number(value.latitude), Number(value.longitude)]
    : [27.7172, 85.3240];

  return (
    <div className="map-frame" style={{ height }}>
      <MapContainer center={center} zoom={14} scrollWheelZoom className="leaflet-map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recenter center={center} zoom={14} />
        <ClickToPick onPick={onChange} />
        {value?.latitude != null && value?.longitude != null && (
          <CircleMarker
            center={center}
            radius={isCurrentLocation ? 11 : 10}
            pathOptions={{
              color: "#ffffff",
              fillColor: isCurrentLocation ? "#2563eb" : "#e26a43",
              fillOpacity: 0.95,
              weight: 3,
            }}
          >
            <Popup>
              {isCurrentLocation ? "Detected current location" : "Selected report location"}
              {isCurrentLocation && locationAccuracy ? ` · approximately ${locationAccuracy} m accuracy` : ""}
            </Popup>
          </CircleMarker>
        )}
      </MapContainer>
    </div>
  );
}

export default function ReportMap({ reports = [], center = [27.7172, 85.3240], zoom = 13, onSelect, userLocation = null }) {
  return (
    <div className="map-frame">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom className="leaflet-map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recenter center={center} zoom={zoom} />
        {userLocation?.latitude != null && userLocation?.longitude != null && (
          <CircleMarker
            center={[Number(userLocation.latitude), Number(userLocation.longitude)]}
            radius={11}
            pathOptions={{ color: "#ffffff", fillColor: "#246fd1", fillOpacity: 1, weight: 4 }}
          >
            <Popup>Your current location</Popup>
          </CircleMarker>
        )}
        {reports.filter((item) => Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude))).map((report) => {
          const color = report.status === "Resolved" ? "#27866c" : report.status === "In Progress" ? "#d28a31" : "#df6845";
          return (
            <CircleMarker
              key={report.report_id}
              center={[Number(report.latitude), Number(report.longitude)]}
              radius={9}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.85, weight: 2 }}
              eventHandlers={{ click: () => onSelect?.(report) }}
            >
              <Popup>
                <div className="map-popup">
                  <strong>{report.title}</strong>
                  <div className="map-popup__reporter"><Avatar avatarPath={report.reporter_avatar_path} name={report.reporter_name} size={28} /><span>{report.reporter_name || "Community member"}</span></div>
                  <span>{report.category?.replaceAll("_", " ")}</span>
                  <StatusBadge status={report.status} />
                  <Link to={`/reports/${report.report_id}`}>View report →</Link>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
