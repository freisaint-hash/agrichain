interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  color?: "green" | "blue" | "orange" | "red" | "purple";
  alert?: boolean;
}

const colorMap = {
  green: { bg: "bg-green-50", border: "border-green-200", icon: "bg-green-100", text: "text-green-700", value: "text-green-800" },
  blue: { bg: "bg-blue-50", border: "border-blue-200", icon: "bg-blue-100", text: "text-blue-700", value: "text-blue-800" },
  orange: { bg: "bg-orange-50", border: "border-orange-200", icon: "bg-orange-100", text: "text-orange-700", value: "text-orange-800" },
  red: { bg: "bg-red-50", border: "border-red-200", icon: "bg-red-100", text: "text-red-700", value: "text-red-800" },
  purple: { bg: "bg-purple-50", border: "border-purple-200", icon: "bg-purple-100", text: "text-purple-700", value: "text-purple-800" },
};

export default function StatCard({
  title,
  value,
  unit,
  icon,
  trend,
  trendValue,
  color = "green",
  alert = false,
}: StatCardProps) {
  const colors = colorMap[color];

  return (
    <div
      className={`${colors.bg} ${colors.border} border rounded-xl p-4 card-hover ${
        alert ? "ring-2 ring-red-400 ring-offset-1" : ""
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${colors.text} mb-1`}>{title}</p>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold ${colors.value}`}>
              {typeof value === "number" ? value.toLocaleString() : value}
            </span>
            {unit && <span className={`text-sm ${colors.text}`}>{unit}</span>}
          </div>
          {trend && trendValue && (
            <div className="flex items-center gap-1 mt-1">
              <span className={trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-500"}>
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
              </span>
              <span className="text-xs text-gray-500">{trendValue}</span>
            </div>
          )}
        </div>
        <div className={`${colors.icon} rounded-xl p-3 text-2xl`}>{icon}</div>
      </div>
      {alert && (
        <div className="mt-2 text-xs text-red-600 font-medium flex items-center gap-1">
          <span>⚠️</span> Requires attention
        </div>
      )}
    </div>
  );
}
