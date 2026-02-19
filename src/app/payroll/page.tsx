"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge, { getPayrollStatusBadge } from "@/components/ui/Badge";
import { payrollRecords, getEmployeeById, getDepartmentName } from "@/lib/data";
import { Download, DollarSign, TrendingUp, Users, CheckCircle } from "lucide-react";

export default function PayrollPage() {
  const [periodFilter, setPeriodFilter] = useState("2025-02");
  const [statusFilter, setStatusFilter] = useState("all");

  const periods = [...new Set(payrollRecords.map((pr) => pr.period))].sort().reverse();

  const filtered = payrollRecords.filter(
    (pr) =>
      (periodFilter === "all" || pr.period === periodFilter) &&
      (statusFilter === "all" || pr.status === statusFilter)
  );

  const totalGross = filtered.reduce((sum, pr) => sum + pr.basicSalary + pr.allowances, 0);
  const totalDeductions = filtered.reduce((sum, pr) => sum + pr.deductions + pr.tax, 0);
  const totalNet = filtered.reduce((sum, pr) => sum + pr.netSalary, 0);
  const paidCount = filtered.filter((pr) => pr.status === "paid").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign size={14} className="text-blue-600" />
              <p className="text-xs text-slate-500 font-medium">Total Gross</p>
            </div>
            <p className="text-2xl font-bold text-blue-600">${(totalGross / 1000).toFixed(1)}K</p>
          </div>
          <div className="bg-red-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} className="text-red-600" />
              <p className="text-xs text-slate-500 font-medium">Total Deductions</p>
            </div>
            <p className="text-2xl font-bold text-red-600">${(totalDeductions / 1000).toFixed(1)}K</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign size={14} className="text-green-600" />
              <p className="text-xs text-slate-500 font-medium">Total Net Pay</p>
            </div>
            <p className="text-2xl font-bold text-green-600">${(totalNet / 1000).toFixed(1)}K</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle size={14} className="text-purple-600" />
              <p className="text-xs text-slate-500 font-medium">Paid Records</p>
            </div>
            <p className="text-2xl font-bold text-purple-600">{paidCount}/{filtered.length}</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex gap-3 flex-wrap">
            <select
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              <option value="all">All Periods</option>
              {periods.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="processed">Processed</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
              <Download size={15} />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              <DollarSign size={15} />
              Run Payroll
            </button>
          </div>
        </div>

        {/* Payroll Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Employee</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Period</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Basic</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Allowances</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Deductions</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Tax</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Net Pay</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((pr) => {
                  const emp = getEmployeeById(pr.employeeId);
                  if (!emp) return null;
                  return (
                    <tr key={pr.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-slate-400">{getDepartmentName(emp.departmentId)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">{pr.period}</td>
                      <td className="px-5 py-4 text-sm text-slate-700 text-right">
                        ${pr.basicSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-4 text-sm text-green-600 text-right">
                        +${pr.allowances.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-4 text-sm text-red-500 text-right">
                        -${pr.deductions.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-4 text-sm text-red-500 text-right">
                        -${pr.tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-4 text-sm font-bold text-slate-800 text-right">
                        ${pr.netSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={getPayrollStatusBadge(pr.status)}>{pr.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-slate-400 text-sm">
                      No payroll records found.
                    </td>
                  </tr>
                )}
              </tbody>
              {/* Totals Row */}
              {filtered.length > 0 && (
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-200">
                    <td colSpan={2} className="px-5 py-3 text-sm font-semibold text-slate-700">
                      Totals ({filtered.length} records)
                    </td>
                    <td className="px-5 py-3 text-sm font-semibold text-slate-700 text-right">
                      ${totalGross.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-5 py-3 text-sm font-semibold text-green-600 text-right">
                      +${filtered.reduce((s, p) => s + p.allowances, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-5 py-3 text-sm font-semibold text-red-500 text-right">
                      -${filtered.reduce((s, p) => s + p.deductions, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-5 py-3 text-sm font-semibold text-red-500 text-right">
                      -${filtered.reduce((s, p) => s + p.tax, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-5 py-3 text-sm font-bold text-slate-800 text-right">
                      ${totalNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-5 py-3"></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
