import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardHeader, CardContent } from "../../components/ui/card";
import ButtonComponent from "../../components/ButtonComponent";
import {
  getChannelById,
  getChannelPage,
  updateChannelSubscription,
} from "../../redux/action/channelAction";

const DetectionConfig = ({ channelId, type = "barehand", onClose }) => {
  const dispatch = useDispatch();
  const { dataByIdChannel, isFetchingChannelDetail } = useSelector(
    (state) => state.channel
  );

  const [config, setConfig] = useState({
    targetTime: 60,
    extraTime: 15,
    roi: { x_axis: 200, y_axis: 100, orderNum: 1 },
  });
  const [isSaving, setIsSaving] = useState(false);

  const typeInfo = {
    barehand: { icon: "✋", label: "Barehand", color: "blue" },
    lingering: { icon: "⏳", label: "Lingering", color: "purple" },
    indicatorLamp: { icon: "💡", label: "Indicator Lamp", color: "amber" },
  }[type] || { icon: "⚙️", label: "Unknown", color: "gray" };

  useEffect(() => {
    if (channelId) dispatch(getChannelById(channelId));
  }, [channelId, dispatch]);

  useEffect(() => {
    if (dataByIdChannel?.detections?.length > 0) {
      const current = dataByIdChannel.detections.find(
        (d) => d.name?.toLowerCase() === type.toLowerCase()
      );
      if (current) {
        setConfig({
          targetTime: current.targetTime || 60,
          extraTime: current.extraTime || 15,
          roi: current.roi || { x_axis: 200, y_axis: 100, orderNum: 1 },
        });
      }
    }
  }, [dataByIdChannel, type]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "2025-09-17 00:00:00";
    return dateStr.replace("T", " ").split(".")[0];
  };

  const handleSave = async () => {
    if (!channelId) return alert("❌ Channel ID tidak ditemukan!");
    setIsSaving(true);

    const existing = dataByIdChannel?.detections || [];

    const updatedDetections = existing.map((d) =>
      d.name?.toLowerCase() === type.toLowerCase()
        ? { ...d, targetTime: config.targetTime, extraTime: config.extraTime, roi: config.roi }
        : d
    );

    if (!existing.some((d) => d.name?.toLowerCase() === type.toLowerCase())) {
      updatedDetections.push({
        name: typeInfo.label,
        description: `Detection config for ${typeInfo.label}`,
        ...config,
      });
    }

    const updatedData = {
      channelId: dataByIdChannel?.channelId || "CH-01",
      channelName: dataByIdChannel?.channelName || "Channel Slot 1",
      description: `Config update for ${typeInfo.label}`,
      cameraId: dataByIdChannel?.cameraId || "CAM-01",
      subscriptionStart: formatDate(dataByIdChannel?.subscriptionStart),
      subscriptionEnd: formatDate(dataByIdChannel?.subscriptionEnd),
      detections: updatedDetections,
    };

    console.log("📤 Sending update:", JSON.stringify(updatedData, null, 2));

    try {
      await dispatch(
        updateChannelSubscription({ id: channelId, data: updatedData })
      ).unwrap();

      alert(`✅ Konfigurasi ${typeInfo.label} berhasil diperbarui!`);
      await dispatch(getChannelById(channelId));
      await dispatch(getChannelPage({ page: 0, size: 10 }));
      onClose?.();
    } catch (error) {
      console.error("❌ Failed to update:", error);
      alert("❌ Gagal update konfigurasi!");
    } finally {
      setIsSaving(false);
    }
  };

  if (isFetchingChannelDetail) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-gray-600">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2"></div>
        <p>Loading configuration...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Card className="w-full shadow-lg rounded-2xl border border-gray-300 bg-white">
        <CardHeader className={`border-b pb-3 bg-${typeInfo.color}-50 rounded-t-2xl`}>
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            {typeInfo.label} Configuration
          </h2>
          <p className="text-sm text-gray-500">
            Atur parameter deteksi untuk tipe {typeInfo.label}
          </p>
        </CardHeader>

        <CardContent className="space-y-8 p-6">
          {/* === Video Evidence Span Section === */}
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-3">
              Video Evidence Span
            </h3>

            {/* Target Time */}
            <div className="flex items-center gap-4 mb-4">
              <label className="w-28 text-sm font-medium text-gray-600 whitespace-nowrap">
                Target Time
              </label>
              <div className="flex items-center w-full gap-3">
                <input
                  type="range"
                  min={10}
                  max={300}
                  step={5}
                  value={config.targetTime}
                  onChange={(e) =>
                    setConfig({ ...config, targetTime: Number(e.target.value) })
                  }
                  className={`flex-1 accent-${typeInfo.color}-600 cursor-pointer`}
                />
                <div className="flex items-center border border-gray-300 rounded-md bg-gray-50 overflow-hidden shadow-sm focus-within:ring-1 focus-within:ring-blue-400">
                  <input
                    type="number"
                    value={config.targetTime}
                    onChange={(e) =>
                      setConfig({ ...config, targetTime: Number(e.target.value) })
                    }
                    className="w-12 text-center bg-gray-50 outline-none text-gray-800 text-xs py-0.5"
                  />
                  <span className="px-2 text-gray-500 text-xs border-l border-gray-300 bg-gray-100">
                    second
                  </span>
                </div>
              </div>
            </div>

            {/* Extra Time */}
            <div className="flex items-center gap-4">
              <label className="w-28 text-sm font-medium text-gray-600 whitespace-nowrap">
                Extra Time
              </label>
              <div className="flex items-center w-full gap-3">
                <input
                  type="range"
                  min={10}
                  max={300}
                  step={5}
                  value={config.extraTime}
                  onChange={(e) =>
                    setConfig({ ...config, extraTime: Number(e.target.value) })
                  }
                  className={`flex-1 accent-${typeInfo.color}-600 cursor-pointer`}
                />
                <div className="flex items-center border border-gray-300 rounded-md bg-gray-50 overflow-hidden shadow-sm focus-within:ring-1 focus-within:ring-blue-400">
                  <input
                    type="number"
                    value={config.extraTime}
                    onChange={(e) =>
                      setConfig({ ...config, extraTime: Number(e.target.value) })
                    }
                    className="w-12 text-center bg-gray-50 outline-none text-gray-800 text-xs py-0.5"
                  />
                  <span className="px-2 text-gray-500 text-xs border-l border-gray-300 bg-gray-100">
                    second
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Video Frame Preview */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-md font-semibold text-gray-700 mb-2">Set ROI</h3>
            <div className="w-full h-44 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-600 border border-dashed border-gray-400">
              🎥 Video Frame ({typeInfo.label})
              <p className="text-sm mt-2">
                ROI: x={config.roi.x_axis}, y={config.roi.y_axis}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <ButtonComponent
              color="white"
              backgroundColor="#F00"
              backgroundHover="#b50407"
              onClick={onClose}
            >
              Close
            </ButtonComponent>
            <ButtonComponent
              color="white"
              backgroundColor="#34C759"
              backgroundHover="#2c9346"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save"}
            </ButtonComponent>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DetectionConfig;
