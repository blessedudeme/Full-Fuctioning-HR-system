"use client";

import { use } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge, {
  getEmployeeStatusBadge,
  getLeaveStatusBadge,
  getPayrollStatusBadge,
} from "@/components/ui/Badge";
import {
  employees,
  getDepartmentName,
  getEmployeeById,
  getLeaveRequestsByEmployee,
  getPayrollByEmployee,
  performanceReviews,
} from "@/lib/data";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  DollarSign,
  Star,
  Edit,
  User,
} from "lucide-react";
import Link from "next/link";

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const employee = getEmployeeById(id);

  if (!employee) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-slate-500 text-lg">Employee not found</p>
          <Link href="/employees" className="mt-4 text-blue-600 hover:underline text-sm">
            ← Back to Employees
          </Link>
        </div>
      </AppLayout>
    );
  }

  const manager = employee.managerId ? getEmployeeById(employee.managerId) : null;
  const leaveHistory = getLeaveRequestsByEmployee(employee.id);
  const payrollHistory = getPayrollByEmployee(employee.id).slice(0, 3);
  const reviews = performanceReviews.filter((r) => r.employeeId === employee.id);
  const directReports = employees.filter((e) => e.managerId === employee.id);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Back + Actions */}
        <div className="flex items-center justify-between">
          <Link
            href="/employees"
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Employees
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Edit size={14} />
            Edit Profile
          </button>
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shrink-0">
              {employee.firstName[0]}{employee.lastName[0]}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start gap-3 justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">
                    {employee.firstName} {employee.lastName}
                  </h2>
                  <p className="text-slate-500 mt-0.5">{employee.jobTitle}</p>
                  <p className="text-sm text-slate-400 mt-0.5">{employee.employeeId}</p>
                </div>
                <Badge variant={getEmployeeStatusBadge(employee.status)} className="text-sm px-3 py-1">
                  {employee.status.replace("_", " ")}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Mail size={14} />
                  {employee.email}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Phone size={14} />
                  {employee.phone}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin size={14} />
                  {employee.city}, {employee.country}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Briefcase size={14} />
                  {getDepartmentName(employee.departmentId)}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Calendar size={14} />
                  Joined {employee.startDate}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <User size={15} />
              Personal Information
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-slate-400">Date of Birth</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{employee.dateOfBirth}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Gender</dt>
                <dd className="text-sm text-slate-700 mt-0.5 capitalize">{employee.gender}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Address</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{employee.address}, {employee.city}, {employee.country}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Emergency Contact</dt>
                <dd className="text-sm text-slate-700 mt-0.5">
                  {employee.emergencyContact.name} ({employee.emergencyContact.relationship})
                  <br />
                  <span className="text-slate-500">{employee.emergencyContact.phone}</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Employment Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Briefcase size={15} />
              Employment Details
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-slate-400">Department</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{getDepartmentName(employee.departmentId)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Contract Type</dt>
                <dd className="text-sm text-slate-700 mt-0.5 capitalize">{employee.contractType.replace("_", " ")}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Manager</dt>
                <dd className="text-sm text-slate-700 mt-0.5">
                  {manager ? `${manager.firstName} ${manager.lastName}` : "No manager (Top level)"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Direct Reports</dt>
                <dd className="text-sm text-slate-700 mt-0.5">
                  {directReports.length > 0
                    ? directReports.map((r) => `${r.firstName} ${r.lastName}`).join(", ")
                    : "None"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Start Date</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{employee.startDate}</dd>
              </div>
            </dl>
          </div>

          {/* Compensation */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <DollarSign size={15} />
              Compensation
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-slate-400">Annual Salary</dt>
                <dd className="text-2xl font-bold text-slate-800 mt-0.5">
                  ${employee.salary.toLocaleString()}
                  <span className="text-sm font-normal text-slate-400 ml-1">{employee.currency}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Monthly Gross</dt>
                <dd className="text-sm text-slate-700 mt-0.5">
                  ${(employee.salary / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Skills</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {employee.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Leave History */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Calendar size={15} />
            Leave History
          </h3>
          {leaveHistory.length === 0 ? (
            <p className="text-sm text-slate-400 py-4 text-center">No leave requests found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Type</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Start</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">End</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Days</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {leaveHistory.map((lr) => (
                    <tr key={lr.id}>
                      <td className="py-2.5 text-sm text-slate-600 capitalize">{lr.type.replace("_", " ")}</td>
                      <td className="py-2.5 text-sm text-slate-600">{lr.startDate}</td>
                      <td className="py-2.5 text-sm text-slate-600">{lr.endDate}</td>
                      <td className="py-2.5 text-sm text-slate-600">{lr.days}</td>
                      <td className="py-2.5">
                        <Badge variant={getLeaveStatusBadge(lr.status)}>{lr.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Performance Reviews */}
        {reviews.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Star size={15} />
              Performance Reviews
            </h3>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border border-slate-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-semibold text-slate-700">{review.period}</span>
                      <span className="text-xs text-slate-400 ml-2">Reviewed by {getEmployeeById(review.reviewerId)?.firstName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={star <= review.overallRating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                        />
                      ))}
                      <span className="text-sm font-medium text-slate-600 ml-1">{review.overallRating}/5</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Strengths</p>
                      <p className="text-slate-600">{review.strengths}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Areas for Improvement</p>
                      <p className="text-slate-600">{review.improvements}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Payroll */}
        {payrollHistory.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <DollarSign size={15} />
              Recent Payroll
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Period</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Basic</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Allowances</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Deductions</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Tax</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Net</th>
                    <th className="text-left text-xs font-semibold text-slate-400 pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {payrollHistory.map((pr) => (
                    <tr key={pr.id}>
                      <td className="py-2.5 text-sm font-medium text-slate-700">{pr.period}</td>
                      <td className="py-2.5 text-sm text-slate-600">${pr.basicSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="py-2.5 text-sm text-green-600">+${pr.allowances.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="py-2.5 text-sm text-red-500">-${pr.deductions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="py-2.5 text-sm text-red-500">-${pr.tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="py-2.5 text-sm font-semibold text-slate-800">${pr.netSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      <td className="py-2.5">
                        <Badge variant={getPayrollStatusBadge(pr.status)}>{pr.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
