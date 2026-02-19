export type EmployeeStatus = "active" | "inactive" | "on_leave" | "terminated";
export type Gender = "male" | "female" | "other";
export type ContractType = "full_time" | "part_time" | "contract" | "intern";
export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";
export type LeaveType = "annual" | "sick" | "maternity" | "paternity" | "unpaid" | "emergency";
export type JobStatus = "open" | "closed" | "on_hold" | "filled";
export type ApplicationStatus = "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";
export type PayrollStatus = "draft" | "processed" | "paid";
export type PerformanceRating = 1 | 2 | 3 | 4 | 5;
export type AttendanceStatus = "present" | "absent" | "late" | "half_day" | "remote";

export interface Department {
  id: string;
  name: string;
  headId: string | null;
  employeeCount: number;
  budget: number;
}

export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  gender: Gender;
  dateOfBirth: string;
  address: string;
  city: string;
  country: string;
  departmentId: string;
  jobTitle: string;
  managerId: string | null;
  contractType: ContractType;
  startDate: string;
  endDate?: string;
  status: EmployeeStatus;
  salary: number;
  currency: string;
  skills: string[];
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
}

export interface LeaveBalance {
  employeeId: string;
  annual: { total: number; used: number; remaining: number };
  sick: { total: number; used: number; remaining: number };
  maternity: { total: number; used: number; remaining: number };
  paternity: { total: number; used: number; remaining: number };
}

export interface Job {
  id: string;
  title: string;
  departmentId: string;
  description: string;
  requirements: string[];
  location: string;
  contractType: ContractType;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  status: JobStatus;
  postedDate: string;
  closingDate: string;
  applicantCount: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  resumeUrl?: string;
  status: ApplicationStatus;
  appliedDate: string;
  notes?: string;
  rating?: number;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  period: string; // "YYYY-MM"
  basicSalary: number;
  allowances: number;
  deductions: number;
  tax: number;
  netSalary: number;
  currency: string;
  status: PayrollStatus;
  processedAt?: string;
  paidAt?: string;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  reviewerId: string;
  period: string; // "YYYY-Q1"
  goals: { title: string; achieved: boolean; score: number }[];
  overallRating: PerformanceRating;
  strengths: string;
  improvements: string;
  comments: string;
  status: "draft" | "submitted" | "acknowledged";
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
  hoursWorked?: number;
  notes?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
  priority: "low" | "medium" | "high";
}
