"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import {
  Building2,
  Bell,
  Shield,
  Users,
  DollarSign,
  Calendar,
  Mail,
  Globe,
  Save,
} from "lucide-react";

const tabs = [
  { id: "company", label: "Company", icon: Building2 },
  { id: "hr", label: "HR Policies", icon: Users },
  { id: "payroll", label: "Payroll", icon: DollarSign },
  { id: "leave", label: "Leave Policy", icon: Calendar },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");

  return (
    <AppLayout>
      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-48 shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5">
          {activeTab === "company" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">Company Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Company Name</label>
                  <input
                    type="text"
                    defaultValue="Acme Corporation"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Industry</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Retail</option>
                    <option>Manufacturing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Company Size</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>1-50</option>
                    <option>51-200</option>
                    <option selected>201-500</option>
                    <option>501-1000</option>
                    <option>1000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Founded Year</label>
                  <input
                    type="number"
                    defaultValue="2010"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Headquarters Address</label>
                  <input
                    type="text"
                    defaultValue="123 Market Street, San Francisco, CA 94105"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">
                    <span className="flex items-center gap-1.5"><Mail size={12} /> HR Email</span>
                  </label>
                  <input
                    type="email"
                    defaultValue="hr@acmecorp.com"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">
                    <span className="flex items-center gap-1.5"><Globe size={12} /> Website</span>
                  </label>
                  <input
                    type="url"
                    defaultValue="https://acmecorp.com"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Default Currency</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>USD - US Dollar</option>
                    <option>EUR - Euro</option>
                    <option>GBP - British Pound</option>
                    <option>CAD - Canadian Dollar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Timezone</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>America/Los_Angeles (PST)</option>
                    <option>America/New_York (EST)</option>
                    <option>America/Chicago (CST)</option>
                    <option>Europe/London (GMT)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === "hr" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">HR Policies</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Probation Period</p>
                    <p className="text-xs text-slate-400">Duration for new employee probation</p>
                  </div>
                  <select className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white">
                    <option>3 months</option>
                    <option>6 months</option>
                    <option>1 year</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Notice Period</p>
                    <p className="text-xs text-slate-400">Required notice before resignation</p>
                  </div>
                  <select className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white">
                    <option>2 weeks</option>
                    <option>1 month</option>
                    <option>2 months</option>
                    <option>3 months</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Work Week</p>
                    <p className="text-xs text-slate-400">Standard working days per week</p>
                  </div>
                  <select className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white">
                    <option>5 days (Mon-Fri)</option>
                    <option>4 days</option>
                    <option>6 days</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Working Hours</p>
                    <p className="text-xs text-slate-400">Standard hours per day</p>
                  </div>
                  <select className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white">
                    <option>8 hours</option>
                    <option>7.5 hours</option>
                    <option>9 hours</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Remote Work Policy</p>
                    <p className="text-xs text-slate-400">Maximum remote days per week</p>
                  </div>
                  <select className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white">
                    <option>0 days (Office only)</option>
                    <option>1 day</option>
                    <option>2 days</option>
                    <option>3 days</option>
                    <option>Fully remote</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payroll" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">Payroll Settings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Pay Frequency</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>Monthly</option>
                    <option>Bi-weekly</option>
                    <option>Weekly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Pay Day</label>
                  <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400">
                    <option>Last day of month</option>
                    <option>25th of month</option>
                    <option>1st of month</option>
                    <option>15th of month</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Tax Rate (%)</label>
                  <input
                    type="number"
                    defaultValue="22"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Allowance Rate (%)</label>
                  <input
                    type="number"
                    defaultValue="10"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Deduction Rate (%)</label>
                  <input
                    type="number"
                    defaultValue="5"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Overtime Rate (multiplier)</label>
                  <input
                    type="number"
                    defaultValue="1.5"
                    step="0.1"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "leave" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">Leave Policy</h2>
              <div className="space-y-3">
                {[
                  { type: "Annual Leave", days: 20, color: "bg-blue-100 text-blue-700" },
                  { type: "Sick Leave", days: 10, color: "bg-red-100 text-red-700" },
                  { type: "Maternity Leave", days: 90, color: "bg-pink-100 text-pink-700" },
                  { type: "Paternity Leave", days: 14, color: "bg-purple-100 text-purple-700" },
                  { type: "Emergency Leave", days: 5, color: "bg-orange-100 text-orange-700" },
                  { type: "Unpaid Leave", days: 30, color: "bg-slate-100 text-slate-700" },
                ].map((policy) => (
                  <div key={policy.type} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${policy.color}`}>
                        {policy.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={policy.days}
                        className="w-20 px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 text-center bg-white"
                      />
                      <span className="text-xs text-slate-400">days/year</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-slate-700">Carry Forward</p>
                  <p className="text-xs text-slate-400">Allow unused leave to carry to next year</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">Notification Preferences</h2>
              <div className="space-y-3">
                {[
                  { label: "New leave request submitted", desc: "Notify HR when an employee submits a leave request" },
                  { label: "Leave request approved/rejected", desc: "Notify employee when their leave is processed" },
                  { label: "New job application", desc: "Notify recruiter when a new application is received" },
                  { label: "Payroll processed", desc: "Notify employees when payroll is processed" },
                  { label: "Performance review due", desc: "Remind managers when reviews are due" },
                  { label: "Employee birthday", desc: "Notify HR team of upcoming employee birthdays" },
                  { label: "Contract expiry", desc: "Alert HR 30 days before contract expiry" },
                ].map((notif) => (
                  <div key={notif.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{notif.label}</p>
                      <p className="text-xs text-slate-400">{notif.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-800">Security Settings</h2>
              <div className="space-y-3">
                {[
                  { label: "Two-Factor Authentication", desc: "Require 2FA for all admin accounts", enabled: true },
                  { label: "Session Timeout", desc: "Auto-logout after 30 minutes of inactivity", enabled: true },
                  { label: "IP Whitelist", desc: "Restrict access to specific IP addresses", enabled: false },
                  { label: "Audit Logging", desc: "Log all user actions for compliance", enabled: true },
                  { label: "Password Complexity", desc: "Enforce strong password requirements", enabled: true },
                  { label: "Single Sign-On (SSO)", desc: "Enable SSO with your identity provider", enabled: false },
                ].map((setting) => (
                  <div key={setting.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{setting.label}</p>
                      <p className="text-xs text-slate-400">{setting.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              <Save size={15} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
