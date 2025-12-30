import { useState } from "react";
import ChipBadge from "../common/ChipBadge";
import PerformanceGauge from "./PerformanceGauge";
import StepsProgressTracker from "./StepsProgressTracker";

const MissionStatsCard = ({
  completed = 10,
  totalMissions = 15,
  performance = 60,
  rating = 4,
  currentStep = 2
}) => {

  const [mode, setMode] = useState("stats"); // "stats" | "completed"

  return (
    <div className="mt-6  px-4">
      
      {/* Title */}
      <div className="flex items-center justify-between">
        <h2 className="text-white text-lg font-semibold">
          Missions Completed
        </h2>

        <div className="flex gap-2">
          <ChipBadge label={completed} active />
          <ChipBadge label={totalMissions} />
        </div>
      </div>

      {/* Card */}
      <div className="mt-4 bg-[#0b0b0b] border border-white/10 rounded-3xl p-5">

        {/* Header */}
        <div className="flex items-center  justify-between mb-3">

          <p className="text-white/70 text-sm">
            Your Stats
          </p>

          <div className="flex gap-2">
            <ChipBadge
              label="Stats"
              active={mode === "stats"}
              onClick={() => setMode("stats")}
            />
            <ChipBadge
              label="Completed"
              active={mode === "completed"}
              onClick={() => setMode("completed")}
            />
          </div>
        </div>

        {/* Gauge + Rating */}
        <div className="flex flex-col items-center py-4">

          <PerformanceGauge percentage={performance} />

          <p className="mt-3 text-white/60">
            Your performance rate
          </p>

          {/* Stars */}
          <div className="mt-2 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-lg ${
                  i < rating ? "text-yellow-400" : "text-white/20"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          {/* Report Button */}
          <button className="mt-4 px-5 py-2 rounded-full
                             bg-purple-600 text-white text-sm
                             shadow-lg hover:scale-105 transition">
            View full report
          </button>
        </div>

        {/* Steps Progress */}
        <StepsProgressTracker currentStep={currentStep} />
      </div>
    </div>
  );
};

export default MissionStatsCard;
