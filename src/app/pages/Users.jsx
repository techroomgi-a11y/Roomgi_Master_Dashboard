import { useState, useMemo } from "react";
import {
  Search,
  ListFilter,
  Eye,
  Ban,
  UserX,
  RefreshCw,
} from "lucide-react";

import { Badge } from "../components/Badge";
import { useGetAllUsersQuery } from "../../redux/api/superAdminApi";

export function Users() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error, refetch } = useGetAllUsersQuery();
  const users = data?.users || [];

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesTab =
        selectedTab === "all"
          ? true
          : selectedTab === "blocked"
          ? user.status === "blocked"
          : user.role === selectedTab;

      const matchesSearch =
        searchQuery === "" ||
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [users, selectedTab, searchQuery]);

  const getStatusVariant = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "suspended":
        return "warning";
      case "blocked":
        return "error";
      default:
        return "default";
    }
  };

  const getRoleVariant = (role) => {
    switch (role) {
      case "tenant":
        return "info";
      case "owner":
        return "purple";
      case "manager":
        return "warning";
      default:
        return "default";
    }
  };

  /* ⏳ Skeleton Loader */
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load users</p>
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
            Users Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all users across the Roomgi platform
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Add New User
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
        <div className="flex border-b border-gray-200 dark:border-gray-700 min-w-max">
          {[
            { id: "all", label: "All Users" },
            { id: "tenant", label: "Tenants" },
            { id: "owner", label: "Property Owners" },
            { id: "manager", label: "Branch Managers" },
            { id: "blocked", label: "Blocked Users" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                selectedTab === tab.id
                  ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>

          <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 flex items-center gap-2">
            <ListFilter size={18} />
            Filters
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                {[
                  "User ID",
                  "Name",
                  "Role",
                  "Contact",
                  "Assigned Property",
                  "Status",
                  "Join Date",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="p-6 text-center text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              )}

              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  <td className="px-4 py-3 font-medium">
                    {user._id}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {user.email}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getRoleVariant(user.role)}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {user.phone || "-"}
                  </td>
                  <td className="px-4 py-3">
                    {user.assignedProperty || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getStatusVariant(user.status)}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {user.joinDate}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3 text-gray-500">
                      <Eye size={16} />
                      <Ban size={16} />
                      <UserX size={16} />
                      <RefreshCw size={16} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
