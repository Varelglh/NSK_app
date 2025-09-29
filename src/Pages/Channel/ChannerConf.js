import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardHeader, CardContent } from "../../components/ui/card";

const DetectionConfig = () => {
  const [targetTime, setTargetTime] = useState(60);
  const [extraTime, setExtraTime] = useState(120);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-4xl shadow-xl rounded-2xl border border-gray-200">
        <CardHeader>
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            ⚙️ Detection Configuration
          </h2>
          <p className="text-sm text-gray-500">
            Atur parameter deteksi untuk Lingering, Barehand, dan Indicator Lamp
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Video Evidence Span */}
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-4">
              Video Evidence Span
            </h3>

            {/* Grid 2 kolom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Target Time */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Target Time
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={10}
                    max={300}
                    step={5}
                    value={targetTime}
                    onChange={(e) => setTargetTime(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <span className="w-16 text-center font-semibold text-gray-700 bg-gray-100 py-1 rounded-lg shadow-sm">
                    {targetTime}s
                  </span>
                </div>
              </div>

              {/* Extra Time */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Extra Time
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={10}
                    max={300}
                    step={5}
                    value={extraTime}
                    onChange={(e) => setExtraTime(Number(e.target.value))}
                    className="w-full accent-green-600 cursor-pointer"
                  />
                  <span className="w-16 text-center font-semibold text-gray-700 bg-gray-100 py-1 rounded-lg shadow-sm">
                    {extraTime}s
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Video Frame / ROI */}
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-3">Set ROI</h3>
            <div className="w-full h-56 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 border border-dashed border-gray-400">
              🎥 Video Frame
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              className="bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              Close
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DetectionConfig;
