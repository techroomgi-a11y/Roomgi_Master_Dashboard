import { StatCard } from "../components/StatCard";
import {
  Users,
  Building2,
  Bed,
  DollarSign,
  AlertCircle,
  UserCheck,
  Crown,
} from "lucide-react";

import { useGetDashboardStatsQuery } from "../../redux/api/superAdminApi";

// Helper: format big numbers
const formatNumber = (num) => {
  if (!num) return 0;
  return new Intl.NumberFormat("en-IN").format(num);
};

export function Dashboard() {
  const { data, isLoading, error, refetch } = useGetDashboardStatsQuery();

  const stats = data?.data;

  // 🔄 Loading skeleton
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  // ❌ Error handling
  if (error) {
    return (
      <div className="p-6 text-red-600 font-medium space-y-3">
        <p>Failed to load dashboard data</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome to Roomgi Master Control Panel
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={formatNumber(stats?.totalUsers)}
          icon={Users}
        />

        <StatCard
          title="Active Tenants"
          value={formatNumber(stats?.activeTenants)}
          icon={UserCheck}
        />

        <StatCard
          title="Property Owners"
          value={formatNumber(stats?.propertyOwners)}
          icon={Crown}
        />

        <StatCard
          title="Total Properties"
          value={formatNumber(stats?.totalProperties)}
          icon={Building2}
        />

        <StatCard
          title="Total Rooms"
          value={formatNumber(stats?.totalRooms)}
          icon={Bed}
        />

        <StatCard
          title="Total Revenue"
          value={`₹${formatNumber(stats?.totalRevenue)}`}
          icon={DollarSign}
        />

        <StatCard
          title="Open Complaints"
          value={formatNumber(stats?.openComplaints)}
          icon={AlertCircle}
        />
      </div>

      {/* Placeholder */}
      <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-lg text-sm text-yellow-800">
        Charts, trends, complaints list, and top properties will be enabled soon.
      </div>
    </div>
  );
}
