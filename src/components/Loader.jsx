const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      {/* SPINNER */}
      <div className="relative w-12 h-12">
        <div className="w-12 h-12 rounded-full border-4 border-gray-200" />
        <div className="absolute inset-0 w-12 h-12 rounded-full border-4 border-transparent border-t-green-700 animate-spin" />
      </div>

      {/* PULSING TEXT */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-gray-700 text-sm font-medium animate-pulse">
          AI is planning your event...
        </p>
        <p className="text-gray-400 text-xs">
          Finding the perfect venue for you
        </p>
      </div>

      {/* LOADING DOTS */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-green-700/60 animate-bounce"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;
