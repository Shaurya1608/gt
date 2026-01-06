import { useState } from "react";
import { Users, Clock } from "lucide-react";
import UploadProofButton from "./UploadProofButton";

const MissionTaskCard = ({ task }) => {
  const [filePreview, setFilePreview] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("idle");

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500/20 text-green-400 border border-green-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
      case "hard":
        return "bg-red-500/20 text-red-400 border border-red-500/30";
      default:
        return "";
    }
  };

  const handleUpload = (file) => {
    const previewURL = URL.createObjectURL(file);
    setFilePreview(previewURL);
    setUploadStatus("selected");
  };

  const clearFile = () => {
    setFilePreview(null);
    setUploadStatus("idle");
  };

  const confirmUpload = () => {
    setUploadStatus("uploaded");
    setFilePreview(null);
  };

  return (
    <div className="group bg-linear-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 hover:border-purple-500/60 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:bg-linear-to-r hover:from-purple-500/15 hover:to-pink-500/15">
      
      {/* Image Section */}
      {task.image && (
        <div className="relative h-28 sm:h-32 md:h-36 w-full overflow-hidden">
          <img
            src={task.image}
            alt={task.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {task.status === "active" && (
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px] sm:text-xs font-semibold">
              Active
            </div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div className="p-3 sm:p-4 md:p-5">
        
        {/* Title & Description */}
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1 line-clamp-2 group-hover:text-purple-200 transition">
          {task.title}
        </h3>

        <p className="text-[10px] sm:text-xs text-gray-300 line-clamp-2 mb-3">
          {task.description}
        </p>

        {/* Tags & Stats */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {/* Difficulty Badge */}
          {task.difficulty && (
            <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap ${getDifficultyColor(task.difficulty)}`}>
              {task.difficulty.charAt(0).toUpperCase() + task.difficulty.slice(1)}
            </span>
          )}
          
          {/* Category Badge */}
          {task.category && (
            <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap bg-blue-500/20 text-blue-400 border border-blue-500/30">
              {task.category}
            </span>
          )}
        </div>

        {/* Info Row */}
        <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-xs text-gray-400 mb-3 pb-3 border-t border-white/10 pt-3">
          {task.participants && (
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {task.participants.toLocaleString()} joined
            </span>
          )}
          {task.timeLeft && (
            <span className="flex items-center gap-1 text-yellow-400">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {task.timeLeft}
            </span>
          )}
        </div>

        {/* Reward & Button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Earn</p>
            <p className="text-lg sm:text-xl font-bold text-purple-300">
              ⭐ {task.reward} GTC
            </p>
          </div>
          <button className="px-3 py-1.5 sm:py-2 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white text-[10px] sm:text-xs font-semibold hover:from-purple-600 hover:to-pink-600 transition">
            Start
          </button>
        </div>

        {/* Upload Preview */}
        {filePreview && uploadStatus === "selected" && (
          <div className="mt-4 p-3 bg-black/50 rounded-lg">
            <p className="text-[11px] text-green-300 mb-2">Preview selected proof</p>
            <img
              src={filePreview}
              alt="proof preview"
              className="rounded-lg border border-purple-300/30 mb-2 max-h-48"
            />
            <div className="flex gap-2">
              <button
                onClick={confirmUpload}
                className="flex-1 rounded-lg bg-green-500/20 border border-green-400/40 text-green-200 text-xs py-2 hover:bg-green-500/30 transition"
              >
                Confirm
              </button>
              <button
                onClick={clearFile}
                className="flex-1 rounded-lg bg-red-500/20 border border-red-400/40 text-red-200 text-xs py-2 hover:bg-red-500/30 transition"
              >
                Remove
              </button>
            </div>
          </div>
        )}

        {/* Success Message */}
        {uploadStatus === "uploaded" && (
          <div className="mt-3 p-2 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-between">
            <p className="text-[12px] text-green-400 font-semibold">✔ Proof uploaded</p>
            <button
              onClick={() => setUploadStatus("idle")}
              className="text-[11px] text-green-300 underline hover:text-green-200"
            >
              Re-Upload
            </button>
          </div>
        )}

        {/* Upload Button */}
        {uploadStatus === "idle" && (
          <div className="mt-4">
            <UploadProofButton onUpload={handleUpload} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MissionTaskCard;
