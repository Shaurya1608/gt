const PerformanceGauge = ({ percentage = 60, size = 120 }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      
      <svg width={size} height={size}>
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#2a2a2a"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="url(#grad)"
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="grad">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>

      <p className="absolute inset-0 flex items-center justify-center
                    text-white text-xl font-bold">
        {percentage}%
      </p>
    </div>
  );
};

export default PerformanceGauge;
