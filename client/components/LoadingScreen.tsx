import { useEffect, useState } from "react";

interface LoadingScreenProps {
  isLoading: boolean;
}

export default function LoadingScreen({ isLoading }: LoadingScreenProps) {
  const [displayLoading, setDisplayLoading] = useState(isLoading);

  useEffect(() => {
    if (isLoading) {
      setDisplayLoading(true);
    } else {
      const timer = setTimeout(() => setDisplayLoading(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!displayLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none transition-opacity duration-600 ${
        isLoading ? "opacity-100" : "opacity-0"
      }`}
      style={{
        background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0a0e27 100%)",
      }}
    >
      <div className="relative w-32 h-32">
        {/* Outer rotating ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: "3px solid transparent",
            borderTop: "3px solid #ffb366",
            borderRight: "3px solid #ff8c42",
            animation: "rotate-glow 2s linear infinite",
          }}
        />

        {/* Middle rotating ring */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            border: "2px solid transparent",
            borderBottom: "2px solid #ffb366",
            borderLeft: "2px solid #ff8c42",
            animation: "rotate-glow 3s linear infinite reverse",
          }}
        />

        {/* Inner pulsing core */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 opacity-20 animate-pulse-glow" />

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-orange-300 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>

      {/* Loading text */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500 font-semibold animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}
