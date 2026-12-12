"use client";

import Link from "next/link";
import Heading from "./components/Heading";

const stats = [
  {
    name: "Total Patients",
    value: "2,847",
    change: "+12%",
    changeLabel: "from last month",
    icon: UsersIcon,
    iconBg: "bg-primary-light",
    iconColor: "text-primary",
    trend: "up",
  },
  {
    name: "Today's Appointments",
    value: "24",
    change: "3 pending",
    changeLabel: "awaiting confirmation",
    icon: CalendarIcon,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    trend: "neutral",
  },
  {
    name: "Active Doctors",
    value: "18",
    change: "+2",
    changeLabel: "new this quarter",
    icon: StethoscopeIcon,
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600 dark:text-green-400",
    trend: "up",
  },
  {
    name: "Revenue This Month",
    value: "$48,320",
    change: "+8.5%",
    changeLabel: "vs last month",
    icon: DollarIcon,
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
    iconColor: "text-purple-600 dark:text-purple-400",
    trend: "up",
  },
];

const recentPatients = [
  { id: "P-2847", name: "Maria Gonzalez", age: 34, gender: "Female", lastVisit: "2024-01-15", status: "Active", statusColor: "badge-success" },
  { id: "P-2832", name: "James Anderson", age: 52, gender: "Male", lastVisit: "2024-01-14", status: "Follow-up", statusColor: "badge-warning" },
  { id: "P-2819", name: "Sarah Chen", age: 28, gender: "Female", lastVisit: "2024-01-13", status: "Active", statusColor: "badge-success" },
  { id: "P-2805", name: "Robert Kim", age: 45, gender: "Male", lastVisit: "2024-01-12", status: "Inactive", statusColor: "badge-danger" },
  { id: "P-2798", name: "Emily Watson", age: 31, gender: "Female", lastVisit: "2024-01-11", status: "New", statusColor: "badge-info" },
];

const upcomingAppointments = [
  { time: "09:00 AM", patient: "Maria Gonzalez", doctor: "Dr. Sarah Johnson", type: "Check-up", status: "Confirmed", statusColor: "badge-success" },
  { time: "10:30 AM", patient: "James Anderson", doctor: "Dr. Michael Chen", type: "Follow-up", status: "Pending", statusColor: "badge-warning" },
  { time: "11:15 AM", patient: "Sarah Chen", doctor: "Dr. Sarah Johnson", type: "Consultation", status: "Confirmed", statusColor: "badge-success" },
  { time: "02:00 PM", patient: "Robert Kim", doctor: "Dr. Emily Davis", type: "Procedure", status: "Confirmed", statusColor: "badge-success" },
  { time: "03:30 PM", patient: "Emily Watson", doctor: "Dr. Michael Chen", type: "New Patient", status: "Pending", statusColor: "badge-warning" },
];

const quickActions = [
  { name: "New Patient", href: "/patients/new", icon: PlusIcon, color: "bg-primary-light text-primary hover:bg-primary/10" },
  { name: "Book Appointment", href: "/appointments/new", icon: CalendarPlusIcon, color: "bg-blue-100 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20" },
  { name: "Add Doctor", href: "/doctors/new", icon: UserPlusIcon, color: "bg-green-100 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20" },
  { name: "Generate Report", href: "/reports/new", icon: DocumentIcon, color: "bg-purple-100 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20" },
];

function UsersIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
}

function CalendarIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
}

function StethoscopeIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
}

function DollarIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}

function PlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
}

function CalendarPlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zm10-5h4m-4 0v4" /></svg>;
}

function UserPlusIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>;
}

function DocumentIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
}

function ArrowRightIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>;
}

function ChevronRightIcon({ className }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-secondary mt-1">Welcome back, Dr. Sarah Johnson. Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-secondary-hover hidden sm:flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export Report
          </button>
          <button className="btn-primary btn-primary-hover flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            New Patient
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card card-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary">{stat.name}</p>
                <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-sm font-medium ${stat.trend === "up" ? "text-success" : stat.trend === "down" ? "text-danger" : "text-secondary"}`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-secondary">{stat.changeLabel}</span>
                </div>
              </div>
              <div className={`${stat.iconBg} stat-icon`}>
                <stat.icon className={`${stat.iconColor} w-6 h-6`} aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Patients */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Recent Patients</h2>
              <p className="text-sm text-secondary mt-0.5">Latest 5 patient records</p>
            </div>
            <Link href="/patients" className="text-sm font-medium text-primary hover:text-primary-hover flex items-center gap-1">
              View all
              <ChevronRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Patient ID</th>
                  <th className="table-header">Name</th>
                  <th className="table-header hidden md:table-cell">Age</th>
                  <th className="table-header hidden md:table-cell">Gender</th>
                  <th className="table-header">Last Visit</th>
                  <th className="table-header">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentPatients.map((patient, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="table-cell font-mono text-sm font-medium">{patient.id}</td>
                    <td className="table-cell font-medium">{patient.name}</td>
                    <td className="table-cell hidden md:table-cell text-secondary">{patient.age}</td>
                    <td className="table-cell hidden md:table-cell text-secondary">{patient.gender}</td>
                    <td className="table-cell text-secondary">{patient.lastVisit}</td>
                    <td className="table-cell">
                      <span className={`badge ${patient.statusColor}`}>{patient.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Upcoming Appointments</h2>
              <p className="text-sm text-secondary mt-0.5">Today&apos;s schedule</p>
            </div>
            <Link href="/appointments" className="text-sm font-medium text-primary hover:text-primary-hover flex items-center gap-1">
              View all
              <ChevronRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="p-6 space-y-4">
            {upcomingAppointments.map((apt, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/30 border border-border">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">{apt.time.split(":")[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{apt.patient}</p>
                  <p className="text-sm text-secondary">{apt.doctor} • {apt.type}</p>
                </div>
                <span className={`badge ${apt.statusColor} flex-shrink-0`}>{apt.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className={`flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/50 transition-all duration-200 group ${action.color}`}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                  <action.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-medium">{action.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-secondary">
        <p>ClinicMS v2.1.0 • Last updated: January 15, 2024</p>
        <p>Next appointment: Today at 9:00 AM with Maria Gonzalez</p>
      </div>
    </div>
  );
}