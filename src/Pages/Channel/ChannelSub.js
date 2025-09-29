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

  // 🔹 state popup config
  const [openConfig, setOpenConfig] = useState(false);
  const [configType, setConfigType] = useState("");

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
    setActiveDetection({ ...activeDetection, [name]: checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = {
      name: channelName,
      cctv,
      activeDetection,
    };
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
              <option value="CCTV-01">CCTV 01</option>
              <option value="CCTV-02">CCTV 02</option>
              <option value="CCTV-03">CCTV 03</option>
            </Input>
          </FormGroup>

          {/* Active Detection with Config Button */}
          <FormGroup>
            <Label className="fw-bold">Active Detection</Label>
            <div className="d-flex flex-row gap-4 mt-2">
              {/* Barehand */}
              <div className="d-flex align-items-center gap-2">
                <Input
                  className="form-check-input"
                  type="checkbox"
                  id="barehand"
                  name="barehand"
                  checked={activeDetection.barehand}
                  onChange={handleCheckboxChange}
                />
                <Label className="form-check-label" for="barehand">
                  ✋ Barehand
                </Label>
                <ButtonComponent
                  color="white"
                  backgroundColor="#2563eb"
                  backgroundHover="#1d4ed8"
                  size="sm"
                  onClick={() => {
                    setConfigType("barehand");
                    setOpenConfig(true);
                  }}
                >
                  ⚙️
                </ButtonComponent>
              </div>

              {/* Lingering */}
              <div className="d-flex align-items-center gap-2">
                <Input
                  className="form-check-input"
                  type="checkbox"
                  id="lingering"
                  name="lingering"
                  checked={activeDetection.lingering}
                  onChange={handleCheckboxChange}
                />
                <Label className="form-check-label" for="lingering">
                  ⏳ Lingering
                </Label>
                <ButtonComponent
                  color="white"
                  backgroundColor="#2563eb"
                  backgroundHover="#1d4ed8"
                  size="sm"
                  onClick={() => {
                    setConfigType("lingering");
                    setOpenConfig(true);
                  }}
                >
                  ⚙️
                </ButtonComponent>
              </div>

              {/* Indicator Lamp */}
              <div className="d-flex align-items-center gap-2">
                <Input
                  className="form-check-input"
                  type="checkbox"
                  id="indicatorLamp"
                  name="indicatorLamp"
                  checked={activeDetection.indicatorLamp}
                  onChange={handleCheckboxChange}
                />
                <Label>💡 Indicator Lamp</Label>
                <ButtonComponent
                  color="white"
                  backgroundColor="#2563eb"
                  backgroundHover="#1d4ed8"
                  size="sm"
                  onClick={() => {
                    setConfigType("indicator");
                    setOpenConfig(true);
                  }}
                >
                  ⚙️
                </ButtonComponent>
              </div>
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

      {/* 🔹 Modal Config Terpisah */}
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