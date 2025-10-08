import React from "react";

const StatusBadge = ({ status }) => {
  const statusColor = status === "Active" ? "#34C759" : "#A0AEC0";

  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 8px", 
        borderRadius: "10px", 
        fontWeight: "600",
        fontSize: "0.8rem", 
        color: "#fff",
        backgroundColor: statusColor,
        minWidth: "55px", 
        textAlign: "center", 
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
