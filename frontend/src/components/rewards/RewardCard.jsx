const RewardCard = ({ reward, onRedeem }) => {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0f0f0f] shadow-xl border border-white/10 w-[140px] sm:w-[160px] md:w-[180px] lg:w-[160px]">

      <div className="h-24 sm:h-28 md:h-32 w-full">
        <img src={reward.image} className="w-full h-full object-cover" />
      </div>

      <div className="bg-[#EBCFA7] px-2 sm:px-3 py-2 flex flex-col items-center gap-1">
        <span className="bg-[#C78D5A] text-white text-xs sm:text-sm px-3 py-1 rounded-lg shadow">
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
