import { Badge } from "../components/Badge";
import { AlertCircle, CircleCheck, Clock, X } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { useGetComplaintsQuery } from "../../redux/api/superAdminApi";

// Helper
const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(num || 0);

export function Complaints() {
  const { data, isLoading, error, refetch } = useGetComplaintsQuery();

  const complaints = data?.complaints || [];

  const openCount = complaints.filter((c) => c.status === "open").length;
  const inProgressCount = complaints.filter(
    (c) => c.status === "in-progress"
  ).length;
  const resolvedCount = complaints.filter((c) => c.status === "resolved").length;
  const closedCount = complaints.filter((c) => c.status === "closed").length;

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case "critical":
        return "error";
      case "high":
        return "warning";
      case "medium":
        return "info";
      default:
        return "default";
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "resolved":
        return "success";
      case "in-progress":
        return "info";
      case "open":
        return "warning";
      default:
        return "default";
    }
  };

  /* ⏳ Loading skeleton */
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load complaints</p>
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
          Complaints & Support
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track and resolve customer complaints
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Open"
          value={formatNumber(openCount)}
          icon={AlertCircle}
        />
        <StatCard
          title="In Progress"
          value={formatNumber(inProgressCount)}
          icon={Clock}
        />
        <StatCard
          title="Resolved"
          value={formatNumber(resolvedCount)}
          icon={CircleCheck}
        />
        <StatCard
          title="Closed"
          value={formatNumber(closedCount)}
          icon={X}
        />
      </div>

      {/* Complaints List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            All Complaints
          </h3>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {complaints.length === 0 && (
            <div className="p-6 text-gray-500 text-center">
              No complaints found
            </div>
          )}

          {complaints.map((complaint) => (
            <div
              key={complaint._id}
              className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                      {complaint.title}
                    </h4>

                    <Badge variant={getPriorityVariant(complaint.priority)}>
                      {complaint.priority}
                    </Badge>

                    <Badge variant={getStatusVariant(complaint.status)}>
                      {complaint.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {complaint.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>
                      <strong>User:</strong> {complaint.userName}
                    </span>
                    <span>
                      <strong>Property:</strong> {complaint.propertyName}
                    </span>
                    <span>
                      <strong>Created:</strong> {complaint.createdAt}
                    </span>
                    {complaint.assignedTo && (
                      <span>
                        <strong>Assigned to:</strong> {complaint.assignedTo}
                      </span>
                    )}
                  </div>
                </div>

                <button className="self-start px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
