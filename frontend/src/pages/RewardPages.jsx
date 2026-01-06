import { useState, useEffect } from "react";

import RewardsHeader from "../components/rewards/RewardsHeader";
import RewardsTabs from "../components/rewards/RewardsTabs";
import RewardsGrid from "../components/rewards/RewardsGrid";

import { rewardsMockData } from "../data/rewards";
import BottomNav from "../components/navigation/BottomNav";

const RewardsPage = () => {

  const [activeTab, setActiveTab] = useState("Special");

  // backend-driven rewards
  const [rewards, setRewards] = useState(rewardsMockData);

  const [loading, setLoading] = useState(false);

  // ⭐ Placeholder — future backend hookup
  const fetchRewardsFromBackend = async () => {
    setLoading(true);

    try {
      // When backend ready, replace with:
      //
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

        {/* <div className="px-4 mt-2">
          <h1 className="text-2xl font-semibold">Rewards Store</h1>
        </div> */}

        <RewardsTabs
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {loading ? (
          <p className="text-center mt-6 text-gray-400">Loading rewards…</p>
        ) : (
          <RewardsGrid
            rewards={rewards[activeTab]}
            onRedeem={handleRedeem}
          />
        )}

      </div>
      <BottomNav />
    </div>
  );
};

export default RewardsPage;
