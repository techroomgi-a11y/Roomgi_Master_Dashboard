import { Badge } from "../components/Badge";
import {
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { StatCard } from "../components/StatCard";
import { useGetPaymentsQuery } from "../../redux/api/superAdminApi";

// Helpers
const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(num || 0);
const formatCurrency = (num) => `₹${formatNumber(num)}`;

export function Payments() {
  const { data, isLoading, error, refetch } = useGetPaymentsQuery();

  const payments = data?.payments || [];

  const getStatusVariant = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "error";
      default:
        return "default";
    }
  };

  // Calculations
  const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);
  const completedPayments = payments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = payments
    .filter((p) => p.status === "pending")
    .reduce((sum, p) => sum + p.amount, 0);
  const failedPayments = payments
    .filter((p) => p.status === "failed")
    .reduce((sum, p) => sum + p.amount, 0);

  /* ⏳ Skeleton loader */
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
        <p>Failed to load payments</p>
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
          Payments
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Monitor all payment transactions
        </p>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Payments"
          value={formatCurrency(totalPayments)}
          icon={DollarSign}
        />
        <StatCard
          title="Completed"
          value={formatCurrency(completedPayments)}
          icon={CheckCircle}
        />
        <StatCard
          title="Pending"
          value={formatCurrency(pendingPayments)}
          icon={TrendingUp}
        />
        <StatCard
          title="Failed"
          value={formatCurrency(failedPayments)}
          icon={AlertCircle}
        />
      </div>

      {/* Payments Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Transactions
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                {[
                  "Payment ID",
                  "User",
                  "Property",
                  "Amount",
                  "Method",
                  "Date",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {payments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="p-6 text-center text-gray-500"
                  >
                    No transactions found
                  </td>
                </tr>
              )}

              {payments.map((payment) => (
                <tr
                  key={payment._id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                    {payment._id}
                  </td>
                  <td className="px-4 py-3 text-gray-900 dark:text-gray-300">
                    {payment.userName}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {payment.propertyName}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(payment.amount)}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {payment.method?.toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {payment.date}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getStatusVariant(payment.status)}>
                      {payment.status}
                    </Badge>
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
