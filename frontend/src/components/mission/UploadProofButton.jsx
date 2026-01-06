import { useRef } from "react";

const UploadProofButton = ({ onUpload }) => {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onUpload?.(file); // pass file to parent (backend later)
  };

  return (
    <>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <button
        onClick={handleClick}
        className="
          w-full h-9 sm:h-10 md:h-11 rounded-lg
          border border-purple-300/40
          text-xs sm:text-sm text-purple-200
          hover:bg-purple-500/10 hover:border-purple-300/60
          transition font-medium
        "
      >
        Click to Upload Proof (0/1)
      </button>
    </>
  );
};

export default UploadProofButton;
