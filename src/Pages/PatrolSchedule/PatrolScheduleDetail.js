import React, { useEffect, useState } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import ModalComponent from "../../components/ModalComponent";
import ButtonComponent from "../../components/ButtonComponent";
import DetectionPatrolConfig from "./DetectionPatrolConfig";
import { getPatrolScheduleDetail } from "../../redux/action/patrolScheduleAction";

const PatrolScheduleDetail = ({ isOpen, toggle, scheduleData }) => {
  const dispatch = useDispatch();
  const { dataDetailPatrol, isFetchingDetailPatrol } = useSelector(
    (state) => state.patrolSchedule
  );

  const detectionOptions = [
  { key: "barehand", label: "✋ Barehand" },
  { key: "lingering", label: "⏳ Lingering" },
  { key: "indicatorLamp", label: "💡 Indicator Lamp" },
];

  const [showConfig, setShowConfig] = useState(false);
  const [configType, setConfigType] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen && scheduleData?.id) {
      dispatch(getPatrolScheduleDetail(scheduleData.id));
    }
  }, [isOpen, scheduleData?.id, dispatch]);

  const handleConfigClick = (type) => {
    setConfigType(type);
    setShowConfig(true);
  };

  if (showConfig) {
    return (
      <ModalComponent
        isOpen={isOpen}
        close={() => {
          setShowConfig(false);
          setConfigType("");
        }}
        title={`Config: ${configType}`}
        showFooter={false}
      >
        <DetectionPatrolConfig
          type={configType}
          patrolId={dataDetailPatrol?.patrolId}
          patrolData={dataDetailPatrol}
          onClose={() => setShowConfig(false)}
        />
      </ModalComponent>
    );
  }

  if (isFetchingDetailPatrol) {
    return (
      <ModalComponent isOpen={isOpen} close={toggle} title="Patrol Detail">
        <p>Loading patrol detail...</p>
      </ModalComponent>
    );
  }

  return (
    <ModalComponent isOpen={isOpen} close={toggle} title="Patrol Detail" showFooter={false}>
      {dataDetailPatrol ? (
        <div>
          <FormGroup>
            <Label className="fw-bold">Channel</Label>
            <Input
              type="text"
              readOnly
              value={`${dataDetailPatrol.channelId || ""} - ${
                dataDetailPatrol.channelName || ""
              }`}
              className="rounded-pill shadow-sm bg-light"
            />
          </FormGroup>

          <FormGroup>
            <Label className="fw-bold">Camera</Label>
            <Input
              type="text"
              readOnly
              value={`${dataDetailPatrol.cameraId || ""} - ${
                dataDetailPatrol.cameraName || ""
              }`}
              className="rounded-pill shadow-sm bg-light"
            />
          </FormGroup>

          <FormGroup>
            <Label className="fw-bold">Subscription Date</Label>
            <Input
              type="text"
              readOnly
              value={
                dataDetailPatrol.subscriptionDate
                  ? new Date(dataDetailPatrol.subscriptionDate).toLocaleString("id-ID", {
                      day: "2-digit",
                      month: "short", 
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      hour12: false, 
                    })
                  : "-"
              }
              className="rounded-pill shadow-sm bg-light"
            />
          </FormGroup>
          
          <FormGroup>
            <Label className="fw-bold">Detections</Label>
            <div className="d-flex flex-row flex-wrap gap-3 mt-2">
              {dataDetailPatrol?.detections?.map((det) => {
                // Cari ikon yang cocok dari detectionOptions
                const matchIcon =
                  detectionOptions.find(
                    (opt) =>
                      det.name?.toLowerCase() ===
                      opt.label.toLowerCase().replace(/✋|⏳|💡/g, "").trim()
                  )?.label.split(" ")[0] || "⚙️";

                return (
                  <div
                    key={det.analyticId}
                    className="d-flex align-items-center justify-content-between border rounded-pill px-3 py-2 shadow-sm bg-light"
                    style={{ minWidth: "220px" }}
                  >
                    <span>
                      {matchIcon} {det.name} 
                    </span>
                    <ButtonComponent
                      color="white"
                      backgroundColor="#2563eb"
                      backgroundHover="#1d4ed8"
                      size="sm"
                      onClick={() => handleConfigClick(det.name)}
                    >
                      ⚙️
                    </ButtonComponent>
                  </div>
                );
              })}
            </div>
          </FormGroup>
          
          <div className="d-flex justify-content-end gap-2 mt-3">
            <ButtonComponent
              color="white"
              backgroundColor="#F00"
              backgroundHover="#b50407"
              onClick={toggle}
            >
              Cancel
            </ButtonComponent>
            <ButtonComponent
              color="white"
              backgroundColor="#34C759"
              backgroundHover="#2c9346"
              type="submit"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save"}
            </ButtonComponent>
          </div>
        </div>
      ) : (
        <p>No detail data found</p>
      )}
    </ModalComponent>
  );
};

export default PatrolScheduleDetail;
