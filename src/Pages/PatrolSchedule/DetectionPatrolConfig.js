import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Card, CardHeader, CardContent } from "../../components/ui/card";
import ButtonComponent from "../../components/ButtonComponent";
import { getPatrolScheduleDetail } from "../../redux/action/patrolScheduleAction";

const DetectionPatrolConfig = ({ patrolId, type = "Barehand", patrolData, onClose }) => {
  const dispatch = useDispatch();
  const [config, setConfig] = useState({
    targetTime: 60,
    extraTime: 15,
    roi: { x_axis: 200, y_axis: 100, orderNum: 1 },
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (patrolData?.detections?.length > 0) {
      const current = patrolData.detections.find(
        (d) => d.name?.toLowerCase() === type.toLowerCase()
      );
      if (current) setConfig(current);
    }
  }, [patrolData, type]);

  const typeInfo = {
    barehand: { label: "Barehand", color: "blue" },
    lingering: { label: "Lingering", color: "purple" },
  }[type.toLowerCase()] || { label: "Unknown", color: "gray" };

  const handleSave = async () => {
    alert(`✅ Konfigurasi ${typeInfo.label} berhasil disimpan (dummy mode)`);
    setIsSaving(true);
    await dispatch(getPatrolScheduleDetail(patrolId));
    setIsSaving(false);
    onClose();
  };

  return (
    <div className="w-full">
      <Card className="w-full shadow-lg rounded-2xl border border-gray-300 bg-white">
        <CardHeader className={`border-b pb-3 bg-${typeInfo.color}-50 rounded-t-2xl`}>
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            {typeInfo.label} Configuration
          </h2>
        </CardHeader>

        <CardContent className="space-y-8 p-6">
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-3">Video Evidence Span</h3>
            <div className="flex items-center gap-4 mb-4">
              <label className="w-28 text-sm font-medium text-gray-600">Target Time</label>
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
                <input
                  type="number"
                  value={config.targetTime}
                  onChange={(e) =>
                    setConfig({ ...config, targetTime: Number(e.target.value) })
                  }
                  className="w-16 text-center border rounded bg-gray-50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="w-28 text-sm font-medium text-gray-600">Extra Time</label>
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
                <input
                  type="number"
                  value={config.extraTime}
                  onChange={(e) =>
                    setConfig({ ...config, extraTime: Number(e.target.value) })
                  }
                  className="w-16 text-center border rounded bg-gray-50"
                />
              </div>
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <h3 className="text-md font-semibold text-gray-700 mb-2">Set ROI</h3>
            <div className="w-full h-44 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-600 border border-dashed border-gray-400">
              🎥 Video Frame ({typeInfo.label})
              <p className="text-sm mt-2">
                ROI: x={config.roi?.x_axis}, y={config.roi?.y_axis}
              </p>
            </div>
          </div>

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

export default DetectionPatrolConfig;
