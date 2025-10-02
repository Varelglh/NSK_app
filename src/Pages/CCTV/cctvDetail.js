import React, { useEffect } from "react";
import ModalComponent from "../../components/ModalComponent";
import { Row, Col, Spinner } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { getCameraById } from "../../redux/action/cameraAction";

const InfoItem = ({ label, value }) => (
  <div>
    <p style={{ margin: 0, fontSize: "0.85rem", color: "#6B7280" }}>{label}</p>
    <p style={{ fontSize: "1rem", fontWeight: "600", color: "#111827" }}>
      {value || "-"}
    </p>
  </div>
);

const CCTVDetailModal = ({ isOpen, close, selectedCCTVId }) => {
  const dispatch = useDispatch();
  const { dataByIdCamera, isFetchingCameraDetail } = useSelector(
    (state) => state.camera
  );
  console.log("dataByIdCamera", dataByIdCamera);

  useEffect(() => {
    if (isOpen && selectedCCTVId) {
      dispatch(getCameraById(selectedCCTVId));
    }
  }, [isOpen, selectedCCTVId, dispatch]);

  return (
    <ModalComponent
      isOpen={isOpen}
      close={close}
      title="CCTV Details"
      showFooter={false}
    >
      {isFetchingCameraDetail ? (
        <div className="d-flex justify-content-center p-4">
          <Spinner color="primary" />
        </div>
      ) : dataByIdCamera?.data ? ( // <-- perhatikan .data
        <Row>
          <Col md={12} className="d-flex flex-column gap-3">
            <InfoItem label="Camera Name" value={dataByIdCamera.data.name} />
            <InfoItem label="Location" value={dataByIdCamera.data.location} />
            <InfoItem label="Stream Address" value={dataByIdCamera.data.url} />
            <InfoItem
              label="Created At"
              value={new Date(dataByIdCamera.data.createdAt).toLocaleString()}
            />
            <InfoItem label="Brand" value={dataByIdCamera.data.brand} />
            <InfoItem
              label="IP Address"
              value={dataByIdCamera.data.ipAddress}
            />
            <InfoItem
              label="MAC Address"
              value={dataByIdCamera.data.macAddress}
            />
            <InfoItem
              label="Active"
              value={dataByIdCamera.data.isActive ? "Yes" : "No"}
            />
          </Col>
        </Row>
      ) : (
        <p className="text-center text-muted">No detail found</p>
      )}
    </ModalComponent>
  );
};

export default CCTVDetailModal;