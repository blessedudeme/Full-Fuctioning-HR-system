"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge, { getJobStatusBadge, getApplicationStatusBadge } from "@/components/ui/Badge";
import { jobs, applications, getDepartmentName, getApplicationsByJob } from "@/lib/data";
import {
  Plus,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  ChevronDown,
  ChevronUp,
  Star,
  Briefcase,
} from "lucide-react";

export default function RecruitmentPage() {
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredJobs = jobs.filter(
    (j) => statusFilter === "all" || j.status === statusFilter
  );

  const totalApplicants = applications.length;
  const openJobs = jobs.filter((j) => j.status === "open").length;
  const inInterviewStage = applications.filter((a) => a.status === "interview").length;
  const offersExtended = applications.filter((a) => a.status === "offer").length;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Open Positions", value: openJobs, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Total Applicants", value: totalApplicants, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "In Interview", value: inInterviewStage, color: "text-yellow-600", bg: "bg-yellow-50" },
            { label: "Offers Extended", value: offersExtended, color: "text-green-600", bg: "bg-green-50" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2">
            {["all", "open", "on_hold", "filled", "closed"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors capitalize ${
                  statusFilter === s
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {s.replace("_", " ")}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={15} />
            Post Job
          </button>
        </div>

        {/* Job Listings */}
        <div className="space-y-3">
          {filteredJobs.map((job) => {
            const jobApps = getApplicationsByJob(job.id);
            const isExpanded = expandedJob === job.id;

            return (
              <div key={job.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {/* Job Header */}
                <div
                  className="p-5 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-base font-semibold text-slate-800">{job.title}</h3>
                        <Badge variant={getJobStatusBadge(job.status)}>
                          {job.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 mt-2">
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Briefcase size={12} />
                          {getDepartmentName(job.departmentId)}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin size={12} />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <DollarSign size={12} />
                          ${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Users size={12} />
                          {job.applicantCount} applicants
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Calendar size={12} />
                          Closes {job.closingDate}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0">
                      {isExpanded ? (
                        <ChevronUp size={18} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={18} className="text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-slate-100 p-5 space-y-5">
                    {/* Job Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{job.description}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Requirements</h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                              <span className="text-blue-500 mt-0.5">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Applications Pipeline */}
                    {jobApps.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                          Applications ({jobApps.length})
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-slate-100">
                                <th className="text-left text-xs font-semibold text-slate-400 pb-2">Candidate</th>
                                <th className="text-left text-xs font-semibold text-slate-400 pb-2">Applied</th>
                                <th className="text-left text-xs font-semibold text-slate-400 pb-2">Stage</th>
                                <th className="text-left text-xs font-semibold text-slate-400 pb-2">Rating</th>
                                <th className="text-left text-xs font-semibold text-slate-400 pb-2">Notes</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                              {jobApps.map((app) => (
                                <tr key={app.id}>
                                  <td className="py-2.5">
                                    <div>
                                      <p className="text-sm font-medium text-slate-700">{app.candidateName}</p>
                                      <p className="text-xs text-slate-400">{app.candidateEmail}</p>
                                    </div>
                                  </td>
                                  <td className="py-2.5 text-sm text-slate-500">{app.appliedDate}</td>
                                  <td className="py-2.5">
                                    <Badge variant={getApplicationStatusBadge(app.status)}>
                                      {app.status}
                                    </Badge>
                                  </td>
                                  <td className="py-2.5">
                                    {app.rating ? (
                                      <div className="flex items-center gap-0.5">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                          <Star
                                            key={s}
                                            size={12}
                                            className={s <= app.rating! ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                                          />
                                        ))}
                                      </div>
                                    ) : (
                                      <span className="text-xs text-slate-300">—</span>
                                    )}
                                  </td>
                                  <td className="py-2.5 text-xs text-slate-500 max-w-[200px] truncate">
                                    {app.notes ?? "—"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {filteredJobs.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <p className="text-slate-400 text-sm">No jobs found for the selected filter.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
