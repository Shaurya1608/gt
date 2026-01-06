import { motion } from "framer-motion";

const AnnouncementBanner = ({ title, message, createdBy }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="
        mt-4 mx-4 sm:mx-6 lg:mx-8 rounded-3xl
        px-4 sm:px-6 py-3 sm:py-4 text-center
        bg-gradient-to-r from-[#a335ff] via-[#ff2fb2] to-[#ffb347]
        shadow-[0_0_40px_rgba(255,0,221,0.45)]
        text-white
        border border-white/30
      "
    >
      {/* TITLE */}
      <p className="text-[11px] sm:text-[12px] md:text-[13px] font-bold tracking-widest">
        {title?.toUpperCase() || "ANNOUNCEMENT!!"}
      </p>

      {/* MESSAGE */}
      <p className="mt-1 text-[12px] sm:text-[13px] md:text-[14px] font-semibold">
        {message}
      </p>

      {/* ADMIN LABEL */}
      <p className="mt-1 text-[9px] sm:text-[10px] opacity-70">
        Posted by Admin — {createdBy}
      </p>
    </motion.div>
  );
};

export default AnnouncementBanner;
