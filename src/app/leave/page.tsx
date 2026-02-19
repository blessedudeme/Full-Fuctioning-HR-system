"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge, { getLeaveStatusBadge } from "@/components/ui/Badge";
import { leaveRequests, leaveBalances, employees, getEmployeeById } from "@/lib/data";
import { Plus, Check, X, Calendar, Clock } from "lucide-react";
import type { LeaveStatus } from "@/lib/types";

export default function LeavePage() {
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | "all">("all");
  const [activeTab, setActiveTab] = useState<"requests" | "balances">("requests");

  const filtered = leaveRequests.filter(
    (lr) => statusFilter === "all" || lr.status === statusFilter
  );

  const pendingCount = leaveRequests.filter((lr) => lr.status === "pending").length;
  const approvedCount = leaveRequests.filter((lr) => lr.status === "approved").length;
  const rejectedCount = leaveRequests.filter((lr) => lr.status === "rejected").length;
  const totalDaysUsed = leaveRequests
    .filter((lr) => lr.status === "approved")
    .reduce((sum, lr) => sum + lr.days, 0);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Pending Requests", value: pendingCount, color: "text-yellow-600", bg: "bg-yellow-50" },
            { label: "Approved", value: approvedCount, color: "text-green-600", bg: "bg-green-50" },
            { label: "Rejected", value: rejectedCount, color: "text-red-600", bg: "bg-red-50" },
            { label: "Total Days Approved", value: totalDaysUsed, color: "text-blue-600", bg: "bg-blue-50" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab("requests")}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === "requests" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Leave Requests
            </button>
            <button
              onClick={() => setActiveTab("balances")}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === "balances" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Leave Balances
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={15} />
            New Request
          </button>
        </div>

        {activeTab === "requests" && (
          <>
            {/* Status Filter */}
            <div className="flex gap-2 flex-wrap">
              {(["all", "pending", "approved", "rejected", "cancelled"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors capitalize ${
                    statusFilter === s
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Employee</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Type</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Duration</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Days</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Reason</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Status</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((lr) => {
                      const emp = getEmployeeById(lr.employeeId);
                      return (
                        <tr key={lr.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                {emp ? `${emp.firstName[0]}${emp.lastName[0]}` : "?"}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-slate-700">
                                  {emp ? `${emp.firstName} ${emp.lastName}` : "Unknown"}
                                </p>
                                <p className="text-xs text-slate-400">{emp?.jobTitle}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm text-slate-600 capitalize">{lr.type.replace("_", " ")}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Calendar size={13} className="text-slate-400" />
                              {lr.startDate} → {lr.endDate}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Clock size={13} className="text-slate-400" />
                              {lr.days} day{lr.days > 1 ? "s" : ""}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm text-slate-500 max-w-[180px] truncate block">{lr.reason}</span>
                          </td>
                          <td className="px-5 py-4">
                            <Badge variant={getLeaveStatusBadge(lr.status)}>
                              {lr.status}
                            </Badge>
                          </td>
                          <td className="px-5 py-4">
                            {lr.status === "pending" && (
                              <div className="flex items-center gap-2">
                                <button className="p-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-600 transition-colors" title="Approve">
                                  <Check size={14} />
                                </button>
                                <button className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors" title="Reject">
                                  <X size={14} />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-slate-400 text-sm">
                          No leave requests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "balances" && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Employee</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Annual Leave</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Sick Leave</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Maternity</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Paternity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leaveBalances.slice(0, 10).map((lb) => {
                    const emp = getEmployeeById(lb.employeeId);
                    if (!emp) return null;
                    return (
                      <tr key={lb.employeeId} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                              {emp.firstName[0]}{emp.lastName[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-700">{emp.firstName} {emp.lastName}</p>
                              <p className="text-xs text-slate-400">{emp.jobTitle}</p>
                            </div>
                          </div>
                        </td>
                        {[lb.annual, lb.sick, lb.maternity, lb.paternity].map((balance, i) => (
                          <td key={i} className="px-5 py-4 text-center">
                            <div className="space-y-1">
                              <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
                                <span className="text-green-600 font-medium">{balance.remaining}</span>
                                <span>/</span>
                                <span>{balance.total}</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-1.5 mx-auto max-w-[80px]">
                                <div
                                  className="bg-blue-500 h-1.5 rounded-full"
                                  style={{ width: `${(balance.remaining / balance.total) * 100}%` }}
                                />
                              </div>
                              <p className="text-xs text-slate-400">{balance.used} used</p>
                            </div>
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
