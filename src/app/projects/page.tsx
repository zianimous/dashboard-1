"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";
import { DataGrid, Column, StatusCell } from "@/components/DataGrid";

type Project = {
  id: string;
  name: string;
  status: "active" | "pending" | "completed" | "cancelled";
  progress: number;
  team: string;
  budget: string;
  deadline: string;
  priority: "high" | "medium" | "low";
};

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    status: "active",
    progress: 75,
    team: "Frontend Team",
    budget: "$45,000",
    deadline: "2024-02-15",
    priority: "high",
  },
  {
    id: "2",
    name: "Mobile App Development",
    status: "pending",
    progress: 30,
    team: "Mobile Team",
    budget: "$120,000",
    deadline: "2024-03-20",
    priority: "high",
  },
  {
    id: "3",
    name: "API Integration",
    status: "active",
    progress: 90,
    team: "Backend Team",
    budget: "$25,000",
    deadline: "2024-01-30",
    priority: "medium",
  },
  {
    id: "4",
    name: "Database Migration",
    status: "completed",
    progress: 100,
    team: "DevOps Team",
    budget: "$15,000",
    deadline: "2024-01-15",
    priority: "medium",
  },
  {
    id: "5",
    name: "UI/UX Redesign",
    status: "active",
    progress: 55,
    team: "Design Team",
    budget: "$35,000",
    deadline: "2024-02-28",
    priority: "high",
  },
  {
    id: "6",
    name: "Security Audit",
    status: "pending",
    progress: 0,
    team: "Security Team",
    budget: "$50,000",
    deadline: "2024-04-10",
    priority: "high",
  },
  {
    id: "7",
    name: "Performance Optimization",
    status: "active",
    progress: 65,
    team: "Backend Team",
    budget: "$20,000",
    deadline: "2024-02-10",
    priority: "medium",
  },
  {
    id: "8",
    name: "Feature Rollout",
    status: "cancelled",
    progress: 40,
    team: "Product Team",
    budget: "$30,000",
    deadline: "2024-01-25",
    priority: "low",
  },
  {
    id: "9",
    name: "Cloud Migration",
    status: "active",
    progress: 80,
    team: "DevOps Team",
    budget: "$80,000",
    deadline: "2024-03-05",
    priority: "high",
  },
  {
    id: "10",
    name: "Analytics Dashboard",
    status: "pending",
    progress: 25,
    team: "Frontend Team",
    budget: "$28,000",
    deadline: "2024-02-20",
    priority: "medium",
  },
  {
    id: "11",
    name: "Customer Portal",
    status: "active",
    progress: 70,
    team: "Full Stack Team",
    budget: "$55,000",
    deadline: "2024-03-15",
    priority: "high",
  },
  {
    id: "12",
    name: "Documentation Update",
    status: "completed",
    progress: 100,
    team: "Content Team",
    budget: "$10,000",
    deadline: "2024-01-10",
    priority: "low",
  },
];

const priorityColors = {
  high: "text-red-400 bg-red-500/20 border-red-500/40",
  medium: "text-yellow-400 bg-yellow-500/20 border-yellow-500/40",
  low: "text-green-400 bg-green-500/20 border-green-500/40",
};

export default function ProjectsPage() {
  const [open, setOpen] = React.useState(false);

  const columns: Column<Project>[] = [
    {
      key: "name",
      header: "Project Name",
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-white text-sm sm:text-base">{value}</div>
          <div className="text-xs text-white/50 mt-0.5">ID: {row.id}</div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (value) => <StatusCell status={value} />,
    },
    {
      key: "progress",
      header: "Progress",
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden min-w-[60px]">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all"
              style={{ width: `${value}%` }}
            />
          </div>
          <span className="text-xs text-white/70 w-8 text-right">{value}%</span>
        </div>
      ),
    },
    {
      key: "team",
      header: "Team",
      sortable: true,
      render: (value) => (
        <span className="text-white/80 font-medium text-sm">{value}</span>
      ),
    },
    {
      key: "budget",
      header: "Budget",
      sortable: true,
      render: (value) => (
        <span className="text-white/90 font-semibold text-sm sm:text-base">{value}</span>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      render: (value) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border capitalize ${priorityColors[value as keyof typeof priorityColors]}`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "deadline",
      header: "Deadline",
      sortable: true,
      render: (value) => {
        const date = new Date(value);
        const isOverdue = date < new Date() && date.toDateString() !== new Date().toDateString();
        return (
          <div>
            <div className={`text-sm ${isOverdue ? "text-red-400" : "text-white/80"}`}>
              {date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            {isOverdue && (
              <div className="text-xs text-red-400/70 mt-0.5">Overdue</div>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#101828] to-[#1a2238] text-gray-100">
      {/* Mobile Sidebar Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-72 bg-[#131a2a]/95 backdrop-blur-xl border-r border-white/10 shadow-2xl p-4 transition-all duration-300 ease-in-out">
            <div className="h-14 flex items-center justify-between mb-4">
              <span className="font-semibold text-lg">Navigation</span>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
          </div>
          <div
            className="flex-1 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        </div>
      )}

      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex flex-1 flex-col min-w-0">
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Projects" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6 overflow-x-hidden">
              {/* Header Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    Projects
                  </h1>
                  <p className="text-white/60 text-sm">
                    Manage and track all your projects in one place
                  </p>
                </div>
                <button className="h-10 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm sm:text-base">
                  + New Project
                </button>
              </div>

              {/* Data Grid */}
              <DataGrid
                data={mockProjects}
                columns={columns}
                pageSize={10}
                searchable={true}
                searchPlaceholder="Search projects..."
              />
            </main>

            {/* Right Bar */}
            <RightBar />
          </div>
        </div>
      </div>
    </div>
  );
}