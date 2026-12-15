const styles = {
  admin: "bg-purple-100 text-purple-700",
  moderator: "bg-amber-100 text-amber-700",
  user: "bg-green-100 text-green-700",
  default: "bg-slate-100 text-slate-600",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
        styles[status] || styles.default
      }`}
    >
      {status}
    </span>
  );
}