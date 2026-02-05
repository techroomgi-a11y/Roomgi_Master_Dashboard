import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const superAdminApi = createApi({
  reducerPath: "superAdminApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/super-admin/",
    credentials: "include",

    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  tagTypes: [
    "Dashboard",
    "Users",
    "Properties",
    "Payments",
    "Subscriptions",
    "Complaints",
    "SystemHealth", // ✅ added
  ],

  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => "dashboard",
      providesTags: ["Dashboard"],
      keepUnusedDataFor: 60,
    }),

    getAllUsers: builder.query({
      query: ({ page = 1, limit = 20, search = "" } = {}) =>
        `users?page=${page}&limit=${limit}&search=${search}`,
      providesTags: ["Users"],
      keepUnusedDataFor: 30,
    }),

    blockUser: builder.mutation({
      query: (id) => ({
        url: `users/${id}/block`,
        method: "PATCH",
      }),
      invalidatesTags: ["Users"],
    }),

    getAllProperties: builder.query({
      query: ({ page = 1, limit = 20, search = "" } = {}) =>
        `properties?page=${page}&limit=${limit}&search=${search}`,
      providesTags: ["Properties"],
      keepUnusedDataFor: 30,
    }),

    blockProperty: builder.mutation({
      query: (id) => ({
        url: `properties/${id}/block`,
        method: "PATCH",
      }),
      invalidatesTags: ["Properties"],
    }),

    getPayments: builder.query({
      query: ({ page = 1, limit = 20 } = {}) =>
        `payments?page=${page}&limit=${limit}`,
      providesTags: ["Payments"],
      keepUnusedDataFor: 30,
    }),

    getSubscriptions: builder.query({
      query: () => "subscriptions",
      providesTags: ["Subscriptions"],
      keepUnusedDataFor: 60,
    }),

    getComplaints: builder.query({
      query: ({ page = 1, limit = 20, status = "" } = {}) =>
        `complaints?page=${page}&limit=${limit}&status=${status}`,
      providesTags: ["Complaints"],
      keepUnusedDataFor: 30,
    }),

    // ✅ NEW
    getSystemHealth: builder.query({
      query: () => "system-health",
      providesTags: ["SystemHealth"],
      keepUnusedDataFor: 60,
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetAllUsersQuery,
  useBlockUserMutation,
  useGetAllPropertiesQuery,
  useBlockPropertyMutation,
  useGetPaymentsQuery,
  useGetSubscriptionsQuery,
  useGetComplaintsQuery,
  useGetSystemHealthQuery, // ✅ export
} = superAdminApi;

export default superAdminApi;
