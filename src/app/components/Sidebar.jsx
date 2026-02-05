import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  Bed,
  CreditCard,
  Crown,
  MessageSquareWarning,
  TrendingUp,
  Activity,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  {
    icon: Users,
    label: "Users Control",
    path: "/users",
    subItems: [
      { label: "All Users", path: "/users" },
      { label: "Tenants", path: "/users?filter=tenant" },
      { label: "Owners", path: "/users?filter=owner" },
      { label: "Managers", path: "/users?filter=manager" },
    ],
  },
  { icon: Building2, label: "Properties", path: "/properties" },
  { icon: Bed, label: "Rooms & Beds", path: "/rooms" },
  { icon: CreditCard, label: "Payments", path: "/payments" },
  { icon: Crown, label: "Subscriptions", path: "/subscriptions" },
  { icon: MessageSquareWarning, label: "Complaints", path: "/complaints" },
  { icon: TrendingUp, label: "Reports & Analytics", path: "/reports" },
  { icon: Activity, label: "System Health", path: "/system" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar({ isCollapsed, onToggle }) {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 z-40 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
        {!isCollapsed ? (
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <div className="ml-3">
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                Roomgi
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Master Control
              </p>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-lg">R</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {menuItems.map((item, index) => (
          <div key={index}>
            <Link
              to={item.path}
              className={`flex items-center px-3 py-2.5 mb-1 rounded-lg transition-all ${
                isActive(item.path)
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="ml-3 text-sm font-medium">{item.label}</span>
              )}
            </Link>
          </div>
        ))}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1.5 shadow-md hover:shadow-lg transition-all"
      >
        {isCollapsed ? (
          <ChevronRight size={16} />
        ) : (
          <ChevronLeft size={16} />
        )}
      </button>
    </aside>
  );
}
