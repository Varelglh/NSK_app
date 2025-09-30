import React, { useState, useEffect } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router-dom";
import ButtonComponent from "../../components/ButtonComponent";
import ModalComponent from "../../components/ModalComponent";
import DetectionConfig from "../Channel/ChannerConf";

const ChannelSubModal = ({ isOpen, toggle, channel }) => {
  const navigate = useNavigate();
  const [channelName, setChannelName] = useState("ch-01");
  const [cctv, setCctv] = useState("");
  const [activeDetection, setActiveDetection] = useState({
    barehand: false,
    lingering: false,
    indicatorLamp: false,
  });

  // 🔹 Config state
  const [openConfig, setOpenConfig] = useState(false);
  const [configType, setConfigType] = useState("");

  // Detection list untuk render otomatis
  const detectionOptions = [
    { key: "barehand", label: "✋ Barehand" },
    { key: "lingering", label: "⏳ Lingering" },
    { key: "indicatorLamp", label: "💡 Indicator Lamp" },
  ];

  useEffect(() => {
    if (channel) {
      setChannelName(channel.name || "");
      setCctv(channel.cctv || "");
      setActiveDetection(
        channel.activeDetection || {
          barehand: false,
          lingering: false,
          indicatorLamp: false,
        }
      );
    }
  }, [channel]);

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setActiveDetection((prev) => ({ ...prev, [name]: checked }));
  };

  const handleConfigClick = (type) => {
    setConfigType(type);
    setOpenConfig(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = { name: channelName, cctv, activeDetection };
    console.log("Updated Channel", updated);
    toggle();
  };

  return (
    <>
      {/* 🔹 Modal Utama */}
      <ModalComponent
        isOpen={isOpen}
        close={toggle}
        title="Channel Subscription"
        showFooter={false}
      >
        <form id="channelForm" onSubmit={handleSubmit}>
          {/* Channel Name */}
          <FormGroup>
            <Label for="channelName" className="fw-bold">
              Channel Name <span className="text-danger">*</span>
            </Label>
            <Input
              id="channelName"
              type="text"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              required
              className="rounded-pill shadow-sm"
            />
          </FormGroup>

          {/* CCTV */}
          <FormGroup>
            <Label for="cctv" className="fw-bold">
              CCTV <span className="text-danger">*</span>
            </Label>
            <Input
              id="cctv"
              type="select"
              value={cctv}
              onChange={(e) => setCctv(e.target.value)}
              required
              className="rounded-pill shadow-sm"
            >
              <option value="" disabled>
                Select CCTV
              </option>
              {["CCTV-01", "CCTV-02", "CCTV-03"].map((cam) => (
                <option key={cam} value={cam}>
                  {cam}
                </option>
              ))}
            </Input>
          </FormGroup>

          {/* Active Detection */}
          <FormGroup>
            <Label className="fw-bold">Active Detection</Label>
            <div className="d-flex flex-row gap-4 mt-2">
              {detectionOptions.map(({ key, label }) => (
                <div key={key} className="d-flex align-items-center gap-2">
                  <Label className="form-check-label" for={key}>
                    {label}
                  </Label>
                  <ButtonComponent
                    color="white"
                    backgroundColor="#2563eb"
                    backgroundHover="#1d4ed8"
                    size="sm"
                    onClick={() => handleConfigClick(key)}
                  >
                    ⚙️
                  </ButtonComponent>
                </div>
              ))}
            </div>
          </FormGroup>

          {/* Actions */}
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
            >
              Save
            </ButtonComponent>
          </div>
        </form>
      </ModalComponent>

      {/* 🔹 Modal Config */}
      <ModalComponent
        isOpen={openConfig}
        close={() => setOpenConfig(false)}
        title={`Config: ${configType}`}
        showFooter={false}
      >
        <DetectionConfig
          type={configType}
          channelName={channelName}
          cctv={cctv}
          onClose={() => setOpenConfig(false)}
        />
      </ModalComponent>
    </>
  );
};

export default ChannelSubModal;
