"use client";

import AppLayout from "@/components/layout/AppLayout";
import { departments, employees, getEmployeeById, getEmployeesByDepartment } from "@/lib/data";
import { Users, DollarSign, TrendingUp, Building2 } from "lucide-react";

export default function OrganizationPage() {
  const totalBudget = departments.reduce((sum, d) => sum + d.budget, 0);
  const totalEmployees = departments.reduce((sum, d) => sum + d.employeeCount, 0);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Building2 size={14} className="text-blue-600" />
              <p className="text-xs text-slate-500 font-medium">Departments</p>
            </div>
            <p className="text-3xl font-bold text-blue-600">{departments.length}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users size={14} className="text-green-600" />
              <p className="text-xs text-slate-500 font-medium">Total Employees</p>
            </div>
            <p className="text-3xl font-bold text-green-600">{totalEmployees}</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign size={14} className="text-purple-600" />
              <p className="text-xs text-slate-500 font-medium">Total Budget</p>
            </div>
            <p className="text-3xl font-bold text-purple-600">${(totalBudget / 1000000).toFixed(1)}M</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} className="text-orange-600" />
              <p className="text-xs text-slate-500 font-medium">Avg Dept Size</p>
            </div>
            <p className="text-3xl font-bold text-orange-600">
              {Math.round(totalEmployees / departments.length)}
            </p>
          </div>
        </div>

        {/* Department Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {departments.map((dept) => {
            const head = dept.headId ? getEmployeeById(dept.headId) : null;
            const deptEmployees = getEmployeesByDepartment(dept.id).slice(0, 4);
            const budgetPerEmployee = dept.budget / dept.employeeCount;

            return (
              <div key={dept.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">{dept.name}</h3>
                    {head && (
                      <p className="text-xs text-slate-400 mt-0.5">
                        Head: {head.firstName} {head.lastName}
                      </p>
                    )}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Building2 size={18} className="text-blue-600" />
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-400">Employees</p>
                    <p className="text-xl font-bold text-slate-700 mt-0.5">{dept.employeeCount}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-400">Annual Budget</p>
                    <p className="text-xl font-bold text-slate-700 mt-0.5">
                      ${(dept.budget / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>

                {/* Budget per employee */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>Budget per employee</span>
                    <span>${(budgetPerEmployee / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{
                        width: `${Math.min((dept.budget / (totalBudget / departments.length)) * 50, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Team Members */}
                {deptEmployees.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-400 mb-2">Team Members</p>
                    <div className="flex items-center gap-1">
                      {deptEmployees.map((emp, i) => (
                        <div
                          key={emp.id}
                          className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                          style={{ marginLeft: i > 0 ? "-6px" : "0" }}
                          title={`${emp.firstName} ${emp.lastName}`}
                        >
                          {emp.firstName[0]}{emp.lastName[0]}
                        </div>
                      ))}
                      {dept.employeeCount > 4 && (
                        <div
                          className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-bold border-2 border-white"
                          style={{ marginLeft: "-6px" }}
                        >
                          +{dept.employeeCount - 4}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Org Chart - Simple Tree View */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-5">Leadership Structure</h3>
          <div className="space-y-4">
            {departments.map((dept) => {
              const head = dept.headId ? getEmployeeById(dept.headId) : null;
              if (!head) return null;
              const directReports = employees.filter(
                (e) => e.managerId === head.id && e.status === "active"
              );

              return (
                <div key={dept.id} className="border border-slate-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                      {head.firstName[0]}{head.lastName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{head.firstName} {head.lastName}</p>
                      <p className="text-xs text-slate-400">{head.jobTitle} · {dept.name}</p>
                    </div>
                  </div>
                  {directReports.length > 0 && (
                    <div className="ml-5 pl-5 border-l-2 border-slate-100 space-y-2">
                      {directReports.map((emp) => (
                        <div key={emp.id} className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white text-xs font-bold">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <span className="text-sm text-slate-700">{emp.firstName} {emp.lastName}</span>
                            <span className="text-xs text-slate-400 ml-2">· {emp.jobTitle}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
