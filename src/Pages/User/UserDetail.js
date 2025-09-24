import ModalComponent from "../../components/ModalComponent";

const UserDetailModal = ({ isOpen, close, selectedUser }) => {
  if (!selectedUser) return null;

  const statusColor =
    selectedUser.status === "Active" ? "#34C759" : "#A0AEC0";

  return (
    <ModalComponent
      isOpen={isOpen}
      close={close}
      title="User Details"
      showFooter={false} // Hilangkan tombol Cancel & Save
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
              Full Name
            </p>
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
              {selectedUser.name}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
              NIK
            </p>
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
              {selectedUser.nik}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
              Email
            </p>
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
              {selectedUser.email}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
              Role
            </p>
            <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
              {selectedUser.role}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>
              Status
            </p>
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
              {selectedUser.status}
            </span>
          </div>
        </div>
      </div>
    </ModalComponent>
  );
};

export default UserDetailModal;
