import ModalComponent from "../../components/ModalComponent";
import {Row, Col} from "reactstrap";

const InfoItem = ({ label, value }) => (
    <div>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>{label}</p>
        <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
            {value || "-"}
        </p>
    </div>
);

const CCTVDetailModal = ({ isOpen, close, selectedCCTV }) => {
    if (!selectedCCTV) return null;

    const fields = [
        { label: "Camera Name", value: selectedCCTV.name },
        { label: "Location", value: selectedCCTV.location },
        { label: "Stream Address", value: selectedCCTV.stream},
        { label: "Registration Date", value: selectedCCTV.registrationDate },
    ];

    return (
        <ModalComponent
            isOpen={isOpen} 
            close={close}
            title="CCTV Details"
            showFooter={false}
        >
            <Row>
                <Col md={12} className="d-flex flex-column gap-3">
                    {fields.map((field, idx) => (
                        <InfoItem key={idx} label={field.label} value={field.value} />
                    ))}
                </Col>
            </Row>
        </ModalComponent>
    );
}
export default CCTVDetailModal;