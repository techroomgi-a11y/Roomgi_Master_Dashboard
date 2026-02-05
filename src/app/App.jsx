import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

/* Layout */
import { Sidebar } from "./components/Sidebar";
import { TopNav } from "./components/TopNav";

/* Pages */
import { Dashboard } from "./pages/Dashboard";
import { Users } from "./pages/Users";
import { Properties } from "./pages/Properties";
import { Payments } from "./pages/Payments";
import { Complaints } from "./pages/Complaints";

/* Shared Components */
import { StatCard } from "./components/StatCard";

/* Mock Data */
import { mockSubscriptions, systemHealthMetrics } from "./data/mockData";

/* Icons */
import {
  Crown,
  TrendingUp,
  AlertCircle,
  CircleCheck,
  Activity,
  Clock,
  Database,
  Zap,
  Server,
  Network,
} from "lucide-react";

export default function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    isDarkMode
      ? root.classList.add("dark")
      : root.classList.remove("dark");
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed((prev) => !prev)}
      />

      <div
        className={`transition-all duration-300 ${
          isSidebarCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        <TopNav
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        />

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/properties" element={<Properties />} />
            <Route
              path="/rooms"
              element={<ComingSoonPage title="Rooms & Beds" />}
            />
            <Route path="/payments" element={<Payments />} />
            <Route path="/subscriptions" element={<SubscriptionsPage />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route
              path="/reports"
              element={<ComingSoonPage title="Reports & Analytics" />}
            />
            <Route path="/system" element={<SystemHealthPage />} />
            <Route
              path="/settings"
              element={<ComingSoonPage title="Settings" />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

/* ------------------ COMING SOON ------------------ */
function ComingSoonPage({ title }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🚧</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This section is coming soon...
        </p>
      </div>
    </div>
  );
}

/* ------------------ SUBSCRIPTIONS ------------------ */
function SubscriptionsPage() {
  const activeCount = mockSubscriptions.filter(
    (s) => s.status === "active"
  ).length;

  const expiredCount = mockSubscriptions.filter(
    (s) => s.status === "expired"
  ).length;

  const totalRevenue = mockSubscriptions.reduce(
    (sum, s) => sum + s.revenue,
    0
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Subscriptions
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active" value={activeCount} icon={CircleCheck} />
        <StatCard title="Expired" value={expiredCount} icon={AlertCircle} />
        <StatCard
          title="Revenue"
          value={`₹${(totalRevenue / 1000).toFixed(0)}K`}
          icon={TrendingUp}
        />
        <StatCard
          title="Enterprise"
          value={
            mockSubscriptions.filter((s) => s.plan === "enterprise").length
          }
          icon={Crown}
        />
      </div>
    </div>
  );
}

/* ------------------ SYSTEM HEALTH ------------------ */
function SystemHealthPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        System Health
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="API Uptime"
          value={`${systemHealthMetrics.apiUptime}%`}
          icon={Activity}
        />
        <StatCard
          title="Response Time"
          value={`${systemHealthMetrics.avgResponseTime}ms`}
          icon={Zap}
        />
        <StatCard
          title="Requests"
          value={`${(
            systemHealthMetrics.totalRequests / 1_000_000
          ).toFixed(2)}M`}
          icon={Network}
        />
        <StatCard
          title="Errors"
          value={`${systemHealthMetrics.errorRate}%`}
          icon={Clock}
        />
        <StatCard
          title="Database"
          value={`${systemHealthMetrics.databaseSize} GB`}
          icon={Database}
        />
        <StatCard
          title="Connections"
          value={systemHealthMetrics.activeConnections}
          icon={Server}
        />
      </div>
    </div>
  );
}
