const RewardCard = ({ reward, onRedeem }) => {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0f0f0f] shadow-xl border border-white/10 w-[150px] sm:w-[160px]">

      <div className="h-28 sm:h-32 w-full">
        <img src={reward.image} className="w-full h-full object-cover" />
      </div>

      <div className="bg-[#EBCFA7] px-3 py-2 flex flex-col items-center gap-1">
        <span className="bg-[#C78D5A] text-white text-xs px-3 py-1 rounded-lg shadow">
          GTC {reward.price}
        </span>

        {reward.stock !== undefined && (
          <p className="text-[10px] text-black/70">
            {reward.stock} left
          </p>
        )}
      </div>

    </div>
  );
};

export default RewardCard;
