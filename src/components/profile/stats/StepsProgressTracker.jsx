const steps = ["Step 1", "Step 2", "Step 3", "Step 4"];

const StepsProgressTracker = ({ currentStep = 2 }) => {
  return (
    <div className="mt-4 flex items-center justify-between px-2">

      {steps.map((label, i) => {
        const step = i + 1;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={i} className="flex flex-col items-center gap-1">
            
            {/* Dot */}
            <div
              className={`w-7 h-7 rounded-full border
                  flex items-center justify-center
                  ${isCompleted ? "bg-purple-500 border-purple-400"
                  : isActive ? "bg-purple-700 border-purple-500"
                  : "bg-[#111] border-white/20"}
              `}
            >
              <span className="text-white text-xs">{step}</span>
            </div>

            {/* Label */}
            <p className={`text-[10px] ${
              isActive || isCompleted
                ? "text-purple-400"
                : "text-white/40"
            }`}>
              {label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default StepsProgressTracker;
