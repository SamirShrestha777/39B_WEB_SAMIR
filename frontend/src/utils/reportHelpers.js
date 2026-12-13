export const REPORT_CATEGORIES = [
  { value: "pothole", label: "Pothole", glyph: "◉" },
  { value: "sinkhole", label: "Sinkhole", glyph: "◌" },
  { value: "street_light", label: "Street light", glyph: "☼" },
  { value: "garbage", label: "Garbage", glyph: "▤" },
  { value: "water_leak", label: "Water leak", glyph: "≈" },
  { value: "other", label: "Other", glyph: "＋" },
];

export const REPORT_STATUSES = ["Pending", "In Progress", "Resolved"];
export const DEFAULT_MAP_CENTER = [27.7172, 85.3240];

export function categoryLabel(value) {
  return REPORT_CATEGORIES.find((item) => item.value === value)?.label || "Other";
}

export function cleanReportPayload(values) {
  return {
    category: values.category,
    title: values.title.trim(),
    description: (values.description || "").trim(),
    latitude: Number(values.latitude),
    longitude: Number(values.longitude),
    ward_no: values.ward_no === "" || values.ward_no == null ? null : Number(values.ward_no),
  };
}

export function reportIsEditable(report, user) {
  return Boolean(user && report && report.user_id === user.user_id && report.status === "Pending");
}

export function reportIsDeletable(report, user) {
  if (!user || !report) return false;
  return user.role === "ward_admin" || (report.user_id === user.user_id && report.status === "Pending");
}
