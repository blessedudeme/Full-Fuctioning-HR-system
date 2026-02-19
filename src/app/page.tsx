"use client";

import Link from "next/link";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Badge, { getLeaveStatusBadge, getEmployeeStatusBadge } from "@/components/ui/Badge";
import {
  Users,
  UserPlus,
  Briefcase,
  Calendar,
  TrendingUp,
  DollarSign,
  Clock,
  Star,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  dashboardStats,
  leaveRequests,
  employees,
  getEmployeeById,
  getDepartmentName,
  announcements,
} from "@/lib/data";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#f97316", "#84cc16"];

export default function DashboardPage() {
  const pendingLeaves = leaveRequests.filter((lr) => lr.status === "pending");
  const recentEmployees = employees.slice(0, 5);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Employees"
            value={dashboardStats.totalEmployees}
            subtitle="Active headcount"
            icon={Users}
            iconColor="text-blue-600"
            iconBg="bg-blue-100"
            trend={{ value: 2.4, label: "vs last month" }}
          />
          <StatCard
            title="New Hires"
            value={dashboardStats.newHiresThisMonth}
            subtitle="This month"
            icon={UserPlus}
            iconColor="text-green-600"
            iconBg="bg-green-100"
            trend={{ value: 50, label: "vs last month" }}
          />
          <StatCard
            title="Open Positions"
            value={dashboardStats.openPositions}
            subtitle="Active job postings"
            icon={Briefcase}
            iconColor="text-purple-600"
            iconBg="bg-purple-100"
          />
          <StatCard
            title="Pending Leaves"
            value={dashboardStats.pendingLeaveRequests}
            subtitle="Awaiting approval"
            icon={Calendar}
            iconColor="text-orange-600"
            iconBg="bg-orange-100"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Attendance Rate"
            value={`${dashboardStats.attendanceRate}%`}
            subtitle="This week"
            icon={Clock}
            iconColor="text-teal-600"
            iconBg="bg-teal-100"
            trend={{ value: 1.2, label: "vs last week" }}
          />
          <StatCard
            title="Avg Performance"
            value={`${dashboardStats.avgPerformanceScore}/5`}
            subtitle="Q4 2024 reviews"
            icon={Star}
            iconColor="text-yellow-600"
            iconBg="bg-yellow-100"
            trend={{ value: 0.3, label: "vs last quarter" }}
          />
          <StatCard
            title="Monthly Payroll"
            value={`$${(dashboardStats.totalPayrollThisMonth / 1000).toFixed(0)}K`}
            subtitle="February 2025"
            icon={DollarSign}
            iconColor="text-indigo-600"
            iconBg="bg-indigo-100"
          />
          <StatCard
            title="Departments"
            value={8}
            subtitle="Active departments"
            icon={TrendingUp}
            iconColor="text-rose-600"
            iconBg="bg-rose-100"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Headcount Trend */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Headcount Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={dashboardStats.monthlyHeadcount}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} domain={[70, 95]} />
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Employees by Department */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">By Department</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={dashboardStats.employeesByDepartment}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  dataKey="count"
                  nameKey="name"
                >
                  {dashboardStats.employeesByDepartment.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span style={{ fontSize: "11px", color: "#64748b" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Attendance This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dashboardStats.attendanceThisWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
              />
              <Legend formatter={(value) => <span style={{ fontSize: "12px", color: "#64748b" }}>{value}</span>} />
              <Bar dataKey="present" fill="#10b981" radius={[4, 4, 0, 0]} name="Present" />
              <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent" />
              <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Late" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Leave Requests */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-700">Pending Leave Requests</h3>
              <Link href="/leave" className="text-xs text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {pendingLeaves.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">No pending requests</p>
              ) : (
                pendingLeaves.map((lr) => {
                  const emp = getEmployeeById(lr.employeeId);
                  return (
                    <div key={lr.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {emp ? `${emp.firstName} ${emp.lastName}` : "Unknown"}
                        </p>
                        <p className="text-xs text-slate-400 capitalize">
                          {lr.type.replace("_", " ")} · {lr.days} day{lr.days > 1 ? "s" : ""}
                        </p>
                      </div>
                      <Badge variant={getLeaveStatusBadge(lr.status)}>
                        {lr.status}
                      </Badge>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Recent Employees */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-700">Recent Employees</h3>
              <Link href="/employees" className="text-xs text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {recentEmployees.map((emp) => (
                <div key={emp.id} className="flex items-center gap-3 py-1.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {emp.firstName[0]}{emp.lastName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">
                      {emp.firstName} {emp.lastName}
                    </p>
                    <p className="text-xs text-slate-400 truncate">{emp.jobTitle}</p>
                  </div>
                  <Badge variant={getEmployeeStatusBadge(emp.status)}>
                    {emp.status.replace("_", " ")}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-700">Announcements</h3>
            </div>
            <div className="space-y-3">
              {announcements.slice(0, 4).map((ann) => (
                <div key={ann.id} className="py-2 border-b border-slate-100 last:border-0">
                  <div className="flex items-start gap-2">
                    <span
                      className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                        ann.priority === "high"
                          ? "bg-red-500"
                          : ann.priority === "medium"
                          ? "bg-yellow-500"
                          : "bg-slate-300"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-700 leading-tight">{ann.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{ann.createdAt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
