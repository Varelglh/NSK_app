import React, { useState, useEffect } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // ✅ tambahkan ini
import ButtonComponent from "../../components/ButtonComponent";
import ModalComponent from "../../components/ModalComponent";
import DetectionConfig from "../Channel/ChannerConf";
import { getChannelById } from "../../redux/action/channelAction"; // ✅ import action redux

const ChannelSubModal = ({ isOpen, toggle, channelData }) => { // ✅ rename prop biar sama kayak parent
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ ambil data detail channel dari redux
  const { dataChannelById, isFetchingChannelDetail } = useSelector(
    (state) => state.channel
  );

  const [channelName, setChannelName] = useState("");
  const [cctv, setCctv] = useState("");
  const [activeDetection, setActiveDetection] = useState({
    barehand: false,
    lingering: false,
    indicatorLamp: false,
  });

  // 🔹 state popup config
  const [openConfig, setOpenConfig] = useState(false);
  const [configType, setConfigType] = useState("");

  const detectionOptions = [
    { key: "barehand", label: "✋ Barehand" },
    { key: "lingering", label: "⏳ Lingering" },
    { key: "indicatorLamp", label: "💡 Indicator Lamp" },
  ];

  // ✅ Ambil detail channel dari API saat modal dibuka
  useEffect(() => {
    if (isOpen && channelData?.id) {
      dispatch(getChannelById(channelData.id));
    }
  }, [isOpen, channelData, dispatch]);

  // ✅ Update state lokal setelah data dari API sudah diterima
  useEffect(() => {
    if (dataChannelById) {
      setChannelName(dataChannelById.name || "");
      setCctv(dataChannelById.cctv || "");
      setActiveDetection(
        dataChannelById.activeDetection || {
          barehand: false,
          lingering: false,
          indicatorLamp: false,
        }
      );
    }
  }, [dataChannelById]);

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
    console.log("✅ Updated Channel", updated);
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
        {isFetchingChannelDetail ? (
          <p>Loading channel detail...</p>
        ) : (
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
        )}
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
