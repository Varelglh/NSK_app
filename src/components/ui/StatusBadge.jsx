import React from "react";

const StatusBadge = ({ status }) => {
  const statusColor = status === "Active" ? "#34C759" : "#A0AEC0";

  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 14px",
        borderRadius: "20px",
        fontWeight: "600",
        fontSize: "0.9rem",
        color: "#fff",
        backgroundColor: statusColor,
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
