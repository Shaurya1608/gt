import { useState, useEffect, useMemo } from "react";
import { Search, Flame, Star, Zap } from "lucide-react";

import RewardsHeader from "../components/rewards/RewardsHeader";
import RewardsTabs from "../components/rewards/RewardsTabs";
import RewardsGrid from "../components/rewards/RewardsGrid";

import { rewardsMockData } from "../data/rewards";
import BottomNav from "../components/navigation/BottomNav";

const RewardsPage = () => {
  const [activeTab, setActiveTab] = useState("Special");
  const [searchQuery, setSearchQuery] = useState("");
  const [rewards, setRewards] = useState(rewardsMockData);
  const [loading, setLoading] = useState(false);
  const [gtcBalance, setGtcBalance] = useState(5000); // Mock user GTC balance

  // Filter rewards based on search
  const filteredRewards = useMemo(() => {
    const tabRewards = rewards[activeTab] || [];
    return tabRewards.filter((reward) =>
      reward.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, activeTab, rewards]);

  // Fetch rewards from backend (placeholder)
  const fetchRewardsFromBackend = async () => {
    setLoading(true);
    try {
      // When backend ready, replace with:
      // const res = await fetch("/api/rewards");
      // const data = await res.json();
      // setRewards(data);

      setRewards(rewardsMockData); // TEMP
    } catch (err) {
      console.error("Failed to load rewards", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRewardsFromBackend(); // load once
  }, []);

  useEffect(() => {
    const handleFocus = () => fetchRewardsFromBackend();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);



  const handleRedeem = (rewardId) => {
    console.log("Redeem reward:", rewardId);
    // Later:
    // await redeemRewardApi(rewardId)
  };

  return (
    <div className="min-h-screen bg-black flex justify-center text-white">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl bg-[#020510] pb-20 rounded-3xl mx-auto">
        <RewardsHeader />

        {/* GTC BALANCE CARD */}
        <div className="mx-4 sm:mx-6 lg:mx-8 mt-4">
          <div className="bg-linear-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-4 sm:p-5 flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-400 mb-1">Your GTC Balance</p>
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">{gtcBalance.toLocaleString()}</h3>
            </div>
            <Zap className="h-12 w-12 sm:h-14 sm:w-14 text-yellow-400 opacity-40" />
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="mx-4 sm:mx-6 lg:mx-8 mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4 sm:h-5 sm:w-5" />
            <input
              type="text"
              placeholder="Search rewards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm placeholder-gray-500 text-white focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/30 transition"
            />
          </div>
        </div>

        <RewardsTabs activeTab={activeTab} onChange={setActiveTab} />

        {/* RESULTS HEADER */}
        <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-semibold text-gray-300 flex items-center gap-2">
            {activeTab === "Special" && <Flame className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />}
            {activeTab === "Daily" && <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />}
            {activeTab === "Weekly" && <Star className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />}
            {activeTab === "Monthly" && <Star className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />}
            {activeTab === "Seasonal" && <Star className="h-4 w-4 sm:h-5 sm:w-5 text-pink-500" />}
            {activeTab} Rewards
          </h2>
          <span className="text-xs sm:text-sm text-gray-500">{filteredRewards.length} available</span>
        </div>

        {loading ? (
          <p className="text-center mt-6 text-gray-400">Loading rewards…</p>
        ) : filteredRewards.length > 0 ? (
          <RewardsGrid rewards={filteredRewards} onRedeem={handleRedeem} />
        ) : (
          <div className="text-center py-12">
            <Flame className="h-12 w-12 sm:h-14 sm:w-14 mx-auto text-gray-600 mb-3" />
            <p className="text-sm sm:text-base text-gray-400">No rewards found</p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Try searching with different keywords</p>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default RewardsPage;
