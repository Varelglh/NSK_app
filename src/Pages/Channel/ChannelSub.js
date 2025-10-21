import React, { useState, useEffect } from "react";
import { FormGroup, Label, Input } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import ButtonComponent from "../../components/ButtonComponent";
import ModalComponent from "../../components/ModalComponent";
import DetectionConfig from "./ChannelConf";
import {
  getChannelById,
  getCameraList,
  updateChannelSubscription,
  getChannelPage,
} from "../../redux/action/channelAction";

const ChannelSubModal = ({ isOpen, toggle, channelData }) => {
  const dispatch = useDispatch();
  const { dataByIdChannel, isFetchingChannelDetail, cameraList } = useSelector(
    (state) => state.channel
  );

  const [channelName, setChannelName] = useState("");
  const [cctvId, setCctvId] = useState("");
  const [activeDetection, setActiveDetection] = useState({
    barehand: false,
    lingering: false,
    indicatorLamp: false,
  });
  const [isSaving, setIsSaving] = useState(false);

  // state 
  const [showConfig, setShowConfig] = useState(false);
  const [configType, setConfigType] = useState("");

  const detectionOptions = [
    { key: "barehand", label: "✋ Barehand" },
    { key: "lingering", label: "⏳ Lingering" },
    { key: "indicatorLamp", label: "💡 Indicator Lamp" },
  ];

  useEffect(() => {
    if (isOpen && channelData?.id) {
      dispatch(getChannelById(channelData.id));
      dispatch(getCameraList());
    }
  }, [isOpen, channelData?.id, dispatch]);

  //  Update state 
  useEffect(() => {
    if (dataByIdChannel && Object.keys(dataByIdChannel).length > 0) {
      const channelIdentifier =
        dataByIdChannel.channelId ||
        dataByIdChannel.id ||
        dataByIdChannel.name ||
        "";

      setChannelName(channelIdentifier);
      setCctvId(dataByIdChannel.cameraId || "");
      setActiveDetection(
        dataByIdChannel.activeDetection || {
          barehand: false,
          lingering: false,
          indicatorLamp: false,
        }
      );
    }
  }, [dataByIdChannel]);

  const handleCctvChange = (e) => setCctvId(e.target.value);

  const handleConfigClick = (type) => {
    setConfigType(type);
    setShowConfig(true); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    const updatedData = {
      channelId: channelName,
      channelName: `Channel slot ${channelName.slice(-1) || ""}`,
      description: `Update subscription for ${channelName}`,
      cameraId: cctvId,
      subscriptionStart: "2025-09-17 00:00:00",
      subscriptionEnd: "2025-09-19 00:00:00",
      detections: [
        {
          name: "Barehand",
          description: "test deteksi barehand",
          targetTime: 60,
          extraTime: 15,
          roi: { x_axis: 200, y_axis: 100, orderNum: 1 },
        },
        {
          name: "Lingering",
          description: "test deteksi lingering",
          targetTime: 50,
          extraTime: 15,
          roi: { x_axis: 300, y_axis: 100, orderNum: 2 },
        },
      ],
    };

    console.log("📤 Sending update:", JSON.stringify(updatedData, null, 2));

    try {
      await dispatch(
        updateChannelSubscription({
          id: channelData?.id,
          data: updatedData,
        })
      ).unwrap();

      alert("✅ Data channel berhasil diperbarui!");
      await dispatch(getChannelById(channelData?.id));
      await dispatch(getChannelPage({ page: 0, size: 10 }));
      toggle();
    } catch (error) {
      console.error("❌ Failed to update channel:", error);
      alert("❌ Gagal memperbarui data channel!");
    } finally {
      setIsSaving(false);
    }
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
        <DetectionConfig
          type={configType}
          channelId={channelData?.id}
          channelName={channelName}
          cctv={cctvId}
          onClose={() => setShowConfig(false)}
        />
      </ModalComponent>
    );
  }

  return (
    <ModalComponent
      isOpen={isOpen}
      close={toggle}
      title="Channel Subscription"
      showFooter={false}
    >
      {isFetchingChannelDetail && !dataByIdChannel ? (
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
              readOnly
              disabled
              className="rounded-pill shadow-sm bg-light"
              style={{ cursor: "not-allowed" }}
            />
          </FormGroup>

          {/* CCTV Dropdown */}
          <FormGroup>
            <Label for="cctv" className="fw-bold">
              CCTV <span className="text-danger">*</span>
            </Label>
            <Input
              id="cctv"
              type="select"
              value={cctvId}
              onChange={handleCctvChange}
              required
              className="rounded-pill shadow-sm"
            >
              <option value="" disabled>
                Select CCTV
              </option>
              {cameraList?.map((cam) => (
                <option key={cam.id} value={cam.id}>
                  {cam.id}
                </option>
              ))}
            </Input>
          </FormGroup>

          {/* Active Detection */}
          <FormGroup>
            <Label className="fw-bold">Active Detection</Label>
            <div className="d-flex flex-row flex-wrap gap-4 mt-2">
              {detectionOptions.map(({ key, label }) => (
                <div
                  key={key}
                  className="d-flex align-items-center justify-content-between border rounded-pill px-3 py-2 shadow-sm bg-light"
                  style={{ minWidth: "210px" }}
                >
                  <span>{label}</span>
                  <ButtonComponent
                    type="button"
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

          {/* Action Buttons */}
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
        </form>
      )}
    </ModalComponent>
  );
};

export default ChannelSubModal;
