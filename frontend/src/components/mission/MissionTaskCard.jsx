import { useState } from "react";
import UploadProofButton from "./UploadProofButton";

const MissionTaskCard = ({ task }) => {
  const [filePreview, setFilePreview] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("idle");
  // idle | selected | uploaded

  const handleUpload = (file) => {
    const previewURL = URL.createObjectURL(file);
    setFilePreview(previewURL);
    setUploadStatus("selected");

    // later → send file to backend here
  };

  const clearFile = () => {
    setFilePreview(null);
    setUploadStatus("idle");
  };

  const confirmUpload = () => {
    // TODO: backend upload -> then mark uploaded
    setUploadStatus("uploaded");

    // hide preview after confirming
    setFilePreview(null);
  };

  return (
    <div className="bg-[#0d0a24] border border-purple-400/40 rounded-2xl p-4 sm:p-5 md:p-6">

      <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">
        {task.title}
      </h3>

      <p className="text-xs sm:text-sm text-gray-400 mt-1">
        Upload a screenshot as proof
      </p>

      <p className="text-xs sm:text-sm text-purple-300 mt-1">
        Earn: ⭐ {task.reward} GTC
      </p>

      {/* Preview UI */}
      {filePreview && uploadStatus === "selected" && (
        <div className="mt-4">
          <p className="text-[11px] text-green-300 mb-2">
            Preview selected proof
          </p>

          <img
            src={filePreview}
            alt="proof preview"
            className="rounded-lg border border-purple-300/30"
          />

          <div className="flex gap-2 mt-3">
            <button
              onClick={confirmUpload}
              className="flex-1 rounded-lg bg-green-500/20 border border-green-400/40 text-green-200 text-xs py-2"
            >
              Confirm Upload
            </button>

            <button
              onClick={clearFile}
              className="flex-1 rounded-lg bg-red-500/20 border border-red-400/40 text-red-200 text-xs py-2"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Success message */}
      {uploadStatus === "uploaded" && (
  <div className="mt-3 flex items-center justify-between">
    <p className="text-[12px] text-green-400 font-semibold">
      ✔ Proof uploaded — awaiting review
    </p>

    <button
      onClick={() => setUploadStatus("idle")}
      className="text-[11px] text-purple-300 underline hover:text-purple-200"
    >
      Re-Upload
    </button>
  </div>
)}

      {/* Upload button */}
      {uploadStatus === "idle" && (
        <div className="mt-4">
          <UploadProofButton onUpload={handleUpload} />
        </div>
      )}
    </div>
  );
};

export default MissionTaskCard;
