"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge, { getAttendanceStatusBadge } from "@/components/ui/Badge";
import { attendanceRecords, employees, getEmployeeById } from "@/lib/data";
import { Clock, UserCheck, UserX, AlertCircle, Download } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { dashboardStats } from "@/lib/data";

export default function AttendancePage() {
  const [dateFilter, setDateFilter] = useState("all");
  const [empFilter, setEmpFilter] = useState("all");

  const uniqueDates = [...new Set(attendanceRecords.map((r) => r.date))].sort().reverse();
  const activeEmployees = employees.filter((e) => e.status === "active");

  const filtered = attendanceRecords.filter(
    (r) =>
      (dateFilter === "all" || r.date === dateFilter) &&
      (empFilter === "all" || r.employeeId === empFilter)
  );

  const presentCount = filtered.filter((r) => r.status === "present" || r.status === "remote").length;
  const absentCount = filtered.filter((r) => r.status === "absent").length;
  const lateCount = filtered.filter((r) => r.status === "late").length;
  const avgHours =
    filtered.filter((r) => r.hoursWorked).reduce((sum, r) => sum + (r.hoursWorked ?? 0), 0) /
    (filtered.filter((r) => r.hoursWorked).length || 1);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-green-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <UserCheck size={14} className="text-green-600" />
              <p className="text-xs text-slate-500 font-medium">Present</p>
            </div>
            <p className="text-3xl font-bold text-green-600">{presentCount}</p>
          </div>
          <div className="bg-red-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <UserX size={14} className="text-red-600" />
              <p className="text-xs text-slate-500 font-medium">Absent</p>
            </div>
            <p className="text-3xl font-bold text-red-600">{absentCount}</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle size={14} className="text-yellow-600" />
              <p className="text-xs text-slate-500 font-medium">Late</p>
            </div>
            <p className="text-3xl font-bold text-yellow-600">{lateCount}</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={14} className="text-blue-600" />
              <p className="text-xs text-slate-500 font-medium">Avg Hours</p>
            </div>
            <p className="text-3xl font-bold text-blue-600">{avgHours.toFixed(1)}h</p>
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Weekly Attendance Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dashboardStats.attendanceThisWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
              />
              <Legend formatter={(v) => <span style={{ fontSize: "12px", color: "#64748b" }}>{v}</span>} />
              <Bar dataKey="present" fill="#10b981" radius={[4, 4, 0, 0]} name="Present" />
              <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent" />
              <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Late" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex gap-3 flex-wrap">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              <option value="all">All Dates</option>
              {uniqueDates.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <select
              value={empFilter}
              onChange={(e) => setEmpFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              <option value="all">All Employees</option>
              {activeEmployees.map((e) => (
                <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>
              ))}
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
            <Download size={15} />
            Export
          </button>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Employee</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Date</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Check In</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Check Out</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Hours</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((record) => {
                  const emp = getEmployeeById(record.employeeId);
                  return (
                    <tr key={record.id} className="hover:bg-slate-50 transition-colors">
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
                      <td className="px-5 py-4 text-sm text-slate-600">{record.date}</td>
                      <td className="px-5 py-4">
                        {record.checkIn ? (
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <Clock size={13} className="text-slate-400" />
                            {record.checkIn}
                          </div>
                        ) : (
                          <span className="text-slate-300 text-sm">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {record.checkOut ? (
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <Clock size={13} className="text-slate-400" />
                            {record.checkOut}
                          </div>
                        ) : (
                          <span className="text-slate-300 text-sm">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {record.hoursWorked ? (
                          <span className="text-sm font-medium text-slate-700">{record.hoursWorked}h</span>
                        ) : (
                          <span className="text-slate-300 text-sm">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={getAttendanceStatusBadge(record.status)}>
                          {record.status.replace("_", " ")}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {record.notes ?? "—"}
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-slate-400 text-sm">
                      No attendance records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
