import React, { useState } from "react";
import { Card, CardHeader, CardContent } from "../../components/ui/card";
import ButtonComponent from "../../components/ButtonComponent";

// Reusable slider component
const RangeSlider = ({ label, value, onChange, color }) => (
  <div>
    <label className="text-sm font-medium text-gray-600">{label}</label>
    <div className="flex items-center gap-4">
      <input
        type="range"
        min={10}
        max={300}
        step={5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full accent-${color}-600 cursor-pointer`}
      />
      <span className="w-16 text-center font-semibold text-gray-700 bg-gray-100 py-1 rounded-lg shadow-sm">
        {value}s
      </span>
    </div>
  </div>
);


const SectionWrapper = ({ title, children }) => (
  <div>
    <h3 className="text-lg font-medium text-gray-700 mb-4">{title}</h3>
    {children}
  </div>
);

const DetectionConfig = ({ onClose, onSave }) => {
  const [targetTime, setTargetTime] = useState(60);
  const [extraTime, setExtraTime] = useState(120);

  const handleSave = () => {
    const configData = { targetTime, extraTime };
    console.log("Saved Config:", configData);
    onSave?.(configData);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="p-6 w-full max-w-4xl">
        <Card className="w-full shadow-xl rounded-2xl border border-gray-200">
          <CardHeader>
            <h2 className="text-1xl font-semibold text-gray-800 flex items-center gap-2">
              ⚙️ Detection Configuration
            </h2>
            <p className="text-sm text-gray-500">
              Atur parameter deteksi untuk Lingering, Barehand, dan Indicator Lamp
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Video Evidence Span */}
            <SectionWrapper title="Video Evidence Span">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <RangeSlider
                  label="Target Time"
                  value={targetTime}
                  onChange={setTargetTime}
                  color="blue"
                />
                <RangeSlider
                  label="Extra Time"
                  value={extraTime}
                  onChange={setExtraTime}
                  color="green"
                />
              </div>
            </SectionWrapper>

            {/* Video Frame / ROI */}
            <SectionWrapper title="Set ROI">
              <div className="w-full h-56 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 border border-dashed border-gray-400">
                🎥 Video Frame
              </div>
            </SectionWrapper>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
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
              >
                Save Changes
              </ButtonComponent>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DetectionConfig;
