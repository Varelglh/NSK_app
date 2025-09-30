import ModalComponent from "../../components/ModalComponent";
import {Row, Col} from "reactstrap";
import StatusBadge from "../../components/ui/StatusBadge";


const InfoItem = ({ label, value }) => (
  <div>
    <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>{label}</p>
    <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
      {value}
    </p>
  </div>
);

const UserDetailModal = ({ isOpen, close, selectedUser }) => {
  if (!selectedUser) return null;

  const leftFields = [
    { label: "Full Name", value: selectedUser.name },
    { label: "NIK", value: selectedUser.nik },
    { label: "Email", value: selectedUser.email },
  ];

  const rightFields = [
    { label: "Role", value: selectedUser.role },
    {  label: "Status", value: <StatusBadge status={selectedUser.status} />,},
  ];

  return (
    <ModalComponent 
    isOpen={isOpen} 
    close={close} 
    title="User Details"
    showFooter={false} 
    >
      <Row>
        <Col md={6} className="d-flex flex-column gap-3">
          {leftFields.map((field, idx) => (
            <InfoItem key={idx} label={field.label} value={field.value} />
          ))}
        </Col>

        <Col md={6} className="d-flex flex-column gap-3">
          {rightFields.map((field, idx) => (
            <InfoItem key={idx} label={field.label} value={field.value} />
          ))}
        </Col>
      </Row>
    </ModalComponent>
  );
}
export default UserDetailModal;
