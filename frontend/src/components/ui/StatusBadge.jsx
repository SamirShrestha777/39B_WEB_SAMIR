export default function StatusBadge({ status = "Pending" }) {
  const modifier = status === "Resolved" ? "success" : status === "In Progress" ? "progress" : "pending";
  return <span className={`status-badge status-badge--${modifier}`}>{status}</span>;
}
