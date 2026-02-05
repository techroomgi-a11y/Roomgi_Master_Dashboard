import { TrendingUp, TrendingDown } from "lucide-react";

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  iconBgColor = "bg-blue-100 dark:bg-blue-900/30",
  iconColor = "text-blue-600 dark:text-blue-400",
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            {title}
          </p>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            {value}
          </h3>

          {trend && (
            <div
              className={`flex items-center text-sm ${
                trend.isPositive
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {trend.isPositive ? (
                <TrendingUp size={16} className="mr-1" />
              ) : (
                <TrendingDown size={16} className="mr-1" />
              )}
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-gray-500 dark:text-gray-400 ml-1">
                vs last month
              </span>
            </div>
          )}
        </div>

        <div className={`${iconBgColor} p-3 rounded-lg`}>
          <Icon className={`${iconColor} w-6 h-6`} />
        </div>
      </div>
    </div>
  );
}
