import { useState, useMemo } from "react";
import {
  Search,
  ListFilter,
  Eye,
  Power,
  UserPlus,
} from "lucide-react";

import { Badge } from "../components/Badge";
import { useGetAllPropertiesQuery } from "../../redux/api/superAdminApi";

// Helpers
const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(num || 0);

export function Properties() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error, refetch } = useGetAllPropertiesQuery();

  const properties = data?.properties || [];

  const filteredProperties = useMemo(() => {
    if (!searchQuery) return properties;

    return properties.filter(
      (property) =>
        property.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.city?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [properties, searchQuery]);

  /* ⏳ Skeleton Loader */
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load properties</p>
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Properties
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all PGs and Hotels
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Add New Property
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>

          <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 flex items-center gap-2 transition-colors">
            <ListFilter size={18} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProperties.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10">
            No properties found
          </div>
        )}

        {filteredProperties.map((property) => (
          <div
            key={property._id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Card Header */}
            <div className="h-32 bg-gradient-to-br from-blue-500 to-purple-600 relative">
              <div className="absolute top-3 right-3">
                <Badge
                  variant={property.status === "active" ? "success" : "error"}
                >
                  {property.status}
                </Badge>
              </div>
              <div className="absolute top-3 left-3">
                <Badge variant={property.type === "PG" ? "info" : "purple"}>
                  {property.type}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {property.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                📍 {property.city}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500">Total Rooms</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatNumber(property.totalRooms)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Occupancy</p>
                  <p className="text-lg font-semibold text-green-600">
                    {property.occupancy}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Revenue</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    ₹{formatNumber(property.revenue)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Occupied</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {property.occupiedRooms}/{property.totalRooms}
                  </p>
                </div>
              </div>

              {/* Manager */}
              <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 mb-1">Assigned Manager</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {property.assignedManager || "Not Assigned"}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                  <Eye size={16} />
                  View
                </button>

                <button className="flex-1 px-3 py-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center gap-2">
                  <UserPlus size={16} />
                  Assign
                </button>

                <button className="px-3 py-2 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-100 transition-colors">
                  <Power size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
