import { motion } from "framer-motion";

const AnnouncementBanner = ({ title, message, createdBy }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="
        mt-4 mx-4 rounded-3xl
        px-4 py-3 text-center
        bg-gradient-to-r from-[#a335ff] via-[#ff2fb2] to-[#ffb347]
        shadow-[0_0_40px_rgba(255,0,221,0.45)]
        text-white
        border border-white/30
      "
    >
      {/* TITLE */}
      <p className="text-[12px] font-bold tracking-widest">
        {title?.toUpperCase() || "ANNOUNCEMENT!!"}
      </p>

      {/* MESSAGE */}
      <p className="mt-1 text-[13px] font-semibold">
        {message}
      </p>

      {/* ADMIN LABEL */}
      <p className="mt-1 text-[10px] opacity-70">
        Posted by Admin — {createdBy}
      </p>
    </motion.div>
  );
};

export default AnnouncementBanner;
