import { HiMenuAlt2 } from "react-icons/hi";
import { IoChevronBack } from "react-icons/io5";
import { BsBarChartFill } from "react-icons/bs";
import { Navigate, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const ProfileNavbar = ({
  balance = 3440,
  currency = "GTC",
  avatar,
  onMenuClick,
  onBack,
  onStatsClick
}) => {

     const navigate = useNavigate();
  return (
    <header className="w-full flex items-center justify-between px-2 sm:px-4 md:px-6 pt-4 mb-17">
      
      {/* Left Section */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Back Button */}
         <button
          onClick={() => navigate(-1)}
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full text-2xl sm:text-3xl text-white flex items-center justify-center hover:bg-white/10 transition"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Menu Button */}
        <button
          onClick={onMenuClick}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#121212] border border-white/10
                     flex items-center justify-center hover:bg-white/10 transition"
        >
          <HiMenuAlt2 className="text-white text-lg sm:text-xl" />
        </button>

      </div>

      {/* Center Balance Display */}
      <div className="flex flex-col items-center">
        <p className="text-[11px] sm:text-[12px] text-white/60">{currency} Balance</p>
        <p className="text-xs sm:text-sm md:text-base font-semibold text-white">
          {balance?.toLocaleString()} {currency}
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Stats Icon */}
        <button
          onClick={() => navigate("/leaderboard")}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#121212] border border-white/10
                     flex items-center justify-center hover:bg-white/10 transition"
        >
          <BsBarChartFill className="text-white text-base sm:text-lg" />
        </button>

        {/* Avatar */}
        <img
          src={avatar || "/default-avatar.png"}
          alt="User Avatar"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-purple-500 object-cover"
        />

      </div>
    </header>
  );
};

export default ProfileNavbar;
