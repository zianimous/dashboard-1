import React from "react";

type CardColor = "blue" | "purple" | "green" | "cyan";

interface CardStatProps {
  title: string;
  value: string;
  delta?: string;
  color?: CardColor;
  trend?: "up" | "down";
  icon?: string;
}

export function CardStat({
  title,
  value,
  delta,
  color = "blue",
  trend,
  icon,
}: CardStatProps) {
  const tintVar: Record<CardColor, string> = {
    blue: "var(--color-tint-blue, #dbeafe)",
    purple: "var(--color-tint-purple, #f3e8ff)",
    green: "var(--color-tint-green, #dcfce7)",
    cyan: "var(--color-tint-cyan, #cffafe)",
  };

  const accentVar: Record<CardColor, string> = {
    blue: "var(--color-accent-blue, #3b82f6)",
    purple: "var(--color-accent-purple, #8b5cf6)",
    green: "var(--color-accent-green, #22c55e)",
    cyan: "var(--color-accent-cyan, #06b6d4)",
  };

  const getTrendIcon = () => {
    if (trend === "up") return "↗️";
    if (trend === "down") return "↘️";
    return "•";
  };

  const isPositive = delta?.includes("+");

  return (
    <div
      className="rounded-2xl p-5 shadow-lg border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:border-white/20"
      style={{
        boxShadow:
          "0 4px 20px rgba(0, 0, 0, 0.15), 0 0 20px rgba(255,255,255,0.05)",
      }}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && (
            <div
              className="flex items-center justify-center text-xl rounded-lg p-1.5"
              style={{
                backgroundColor: `${accentVar[color]}15`,
                color: accentVar[color],
              }}
            >
              {icon}
            </div>
          )}
          <span
            className="text-sm font-medium tracking-wide"
            style={{ color: accentVar[color] }}
          >
            {title}
          </span>
        </div>

        <div
          className="h-8 w-8 rounded-lg flex items-center justify-center text-lg"
          style={{
            backgroundColor: `${accentVar[color]}20`,
            color: accentVar[color],
            boxShadow: `0 0 10px ${accentVar[color]}40`,
          }}
        >
          {getTrendIcon()}
        </div>
      </div>

      {/* Value + Delta */}
      <div className="flex items-end justify-between mb-3">
        <div className="text-3xl font-bold tracking-tight text-white">
          {value}
        </div>
        {delta && (
          <div
            className={`text-xs font-semibold px-2 py-1 rounded-full border transition-all duration-200`}
            style={{
              backgroundColor: isPositive
                ? `${accentVar[color]}20`
                : "rgba(239,68,68,0.2)",
              color: isPositive ? accentVar[color] : "#ef4444",
              borderColor: isPositive
                ? `${accentVar[color]}40`
                : "rgba(239,68,68,0.4)",
            }}
          >
            {delta}
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: isPositive ? "78%" : "42%",
            background: `linear-gradient(90deg, ${accentVar[color]}, ${accentVar[color]}aa)`,
            boxShadow: `0 0 10px ${accentVar[color]}40`,
          }}
        />
      </div>
    </div>
  );
}

export default CardStat;
