const StatusBadge = ({ status }) => {
  const baseClass =
    "inline-block px-3 py-1 rounded-full font-semibold text-sm text-white";
  const statusClass = status === "Active" ? "bg-green-500" : "bg-gray-400";

  return <span className={`${baseClass} ${statusClass}`}>{status}</span>;
};

export default StatusBadge;
