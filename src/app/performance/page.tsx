"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Badge from "@/components/ui/Badge";
import { performanceReviews, employees, getEmployeeById } from "@/lib/data";
import { Star, Plus, TrendingUp, Award, Target, ChevronDown, ChevronUp } from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const ratingColors: Record<number, string> = {
  1: "text-red-600",
  2: "text-orange-600",
  3: "text-yellow-600",
  4: "text-blue-600",
  5: "text-green-600",
};

const ratingLabels: Record<number, string> = {
  1: "Poor",
  2: "Below Average",
  3: "Meets Expectations",
  4: "Exceeds Expectations",
  5: "Outstanding",
};

const ratingDistribution = [1, 2, 3, 4, 5].map((r) => ({
  rating: ratingLabels[r],
  count: performanceReviews.filter((pr) => pr.overallRating === r).length,
}));

const avgRating =
  performanceReviews.reduce((sum, pr) => sum + pr.overallRating, 0) / performanceReviews.length;

export default function PerformancePage() {
  const [expandedReview, setExpandedReview] = useState<string | null>(null);
  const [periodFilter, setPeriodFilter] = useState("all");

  const periods = [...new Set(performanceReviews.map((pr) => pr.period))];
  const filtered = performanceReviews.filter(
    (pr) => periodFilter === "all" || pr.period === periodFilter
  );

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-yellow-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Star size={14} className="text-yellow-600" />
              <p className="text-xs text-slate-500 font-medium">Avg Rating</p>
            </div>
            <p className="text-3xl font-bold text-yellow-600">{avgRating.toFixed(1)}/5</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Target size={14} className="text-blue-600" />
              <p className="text-xs text-slate-500 font-medium">Reviews Done</p>
            </div>
            <p className="text-3xl font-bold text-blue-600">{performanceReviews.length}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Award size={14} className="text-green-600" />
              <p className="text-xs text-slate-500 font-medium">Outstanding</p>
            </div>
            <p className="text-3xl font-bold text-green-600">
              {performanceReviews.filter((pr) => pr.overallRating === 5).length}
            </p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} className="text-purple-600" />
              <p className="text-xs text-slate-500 font-medium">Pending Review</p>
            </div>
            <p className="text-3xl font-bold text-purple-600">
              {employees.filter((e) => e.status === "active").length - performanceReviews.length}
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Rating Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ratingDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis dataKey="rating" type="category" tick={{ fontSize: 11, fill: "#64748b" }} width={130} />
                <Tooltip
                  contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Employees" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Goal Achievement Radar</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart
                data={[
                  { subject: "Technical", A: 4.2 },
                  { subject: "Leadership", A: 3.8 },
                  { subject: "Communication", A: 4.0 },
                  { subject: "Innovation", A: 3.5 },
                  { subject: "Teamwork", A: 4.5 },
                  { subject: "Delivery", A: 4.1 },
                ]}
              >
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#64748b" }} />
                <Radar name="Avg Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2">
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
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={15} />
            New Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="space-y-3">
          {filtered.map((review) => {
            const emp = getEmployeeById(review.employeeId);
            const reviewer = getEmployeeById(review.reviewerId);
            const isExpanded = expandedReview === review.id;
            const goalsAchieved = review.goals.filter((g) => g.achieved).length;

            return (
              <div key={review.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div
                  className="p-5 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedReview(isExpanded ? null : review.id)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {emp ? `${emp.firstName[0]}${emp.lastName[0]}` : "?"}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {emp ? `${emp.firstName} ${emp.lastName}` : "Unknown"}
                        </p>
                        <p className="text-xs text-slate-400">
                          {emp?.jobTitle} · Reviewed by {reviewer?.firstName} {reviewer?.lastName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-slate-400">Period</p>
                        <p className="text-sm font-medium text-slate-700">{review.period}</p>
                      </div>
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-slate-400">Goals</p>
                        <p className="text-sm font-medium text-slate-700">{goalsAchieved}/{review.goals.length}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={14}
                            className={s <= review.overallRating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                          />
                        ))}
                        <span className={`text-sm font-bold ml-1 ${ratingColors[review.overallRating]}`}>
                          {review.overallRating}
                        </span>
                      </div>
                      <Badge
                        variant={
                          review.status === "acknowledged"
                            ? "green"
                            : review.status === "submitted"
                            ? "blue"
                            : "gray"
                        }
                      >
                        {review.status}
                      </Badge>
                      {isExpanded ? (
                        <ChevronUp size={16} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={16} className="text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 p-5 space-y-5">
                    {/* Goals */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Goals</h4>
                      <div className="space-y-2">
                        {review.goals.map((goal, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                                  goal.achieved ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                                }`}
                              >
                                {goal.achieved ? "✓" : "✗"}
                              </div>
                              <span className="text-sm text-slate-700">{goal.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  size={12}
                                  className={s <= goal.score ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Feedback */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">Strengths</h4>
                        <p className="text-sm text-slate-600">{review.strengths}</p>
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg">
                        <h4 className="text-xs font-semibold text-orange-700 uppercase tracking-wider mb-2">Areas for Improvement</h4>
                        <p className="text-sm text-slate-600">{review.improvements}</p>
                      </div>
                    </div>

                    {review.comments && (
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">Manager Comments</h4>
                        <p className="text-sm text-slate-600">{review.comments}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400">
                        Overall: <span className={`font-semibold ${ratingColors[review.overallRating]}`}>
                          {ratingLabels[review.overallRating]}
                        </span>
                      </p>
                      <p className="text-xs text-slate-400">Created: {review.createdAt}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <p className="text-slate-400 text-sm">No performance reviews found.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
