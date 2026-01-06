import RewardCard from "./RewardCard";

const RewardsGrid = ({ rewards = [], onRedeem }) => {
  if (!rewards.length) {
    return (
      <p className="text-center text-gray-400 mt-6">
        No rewards available in this category yet.
      </p>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 place-items-center px-4 sm:px-6 lg:px-8">
      {rewards.map((reward) => (
        <RewardCard
          key={reward.id}
          reward={reward}
          onRedeem={onRedeem}
        />
      ))}
    </div>
  );
};

export default RewardsGrid;
