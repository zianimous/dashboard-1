"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";
import { CardStat } from "@/components/CardStat";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Home() {
  const [open, setOpen] = React.useState(false);

  // --- Dummy data for charts ---
  const trafficData = [
    { name: "Mon", users: 4000, views: 2400 },
    { name: "Tue", users: 3000, views: 1398 },
    { name: "Wed", users: 2000, views: 9800 },
    { name: "Thu", users: 2780, views: 3908 },
    { name: "Fri", users: 1890, views: 4800 },
    { name: "Sat", users: 2390, views: 3800 },
    { name: "Sun", users: 3490, views: 4300 },
  ];

  const engagementData = [
    { name: "Likes", value: 400 },
    { name: "Comments", value: 300 },
    { name: "Shares", value: 300 },
    { name: "Saves", value: 200 },
  ];
  const COLORS = ["#00C49F", "#0088FE", "#FFBB28", "#FF8042"];

  const conversionData = [
    { name: "Jan", rate: 45 },
    { name: "Feb", rate: 52 },
    { name: "Mar", rate: 49 },
    { name: "Apr", rate: 61 },
    { name: "May", rate: 58 },
    { name: "Jun", rate: 65 },
  ];

  const bounceData = [
    { name: "Landing Page", rate: 35 },
    { name: "Product Page", rate: 28 },
    { name: "Checkout", rate: 45 },
    { name: "Blog", rate: 25 },
  ];

  const performanceData = [
    { name: "Week 1", metric: 40 },
    { name: "Week 2", metric: 55 },
    { name: "Week 3", metric: 48 },
    { name: "Week 4", metric: 70 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#101828] to-[#1a2238] text-gray-100">
      {/* Mobile Overlay Sidebar */}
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
            {/* Mobile nav items can go here */}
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
          <Header onToggleSidebar={() => setOpen(true)} />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-8 lg:space-y-10">
              {/* KPI Section */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-white/90">
                  Performance Overview
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <CardStat title="Total Views" value="7,265" delta="+1.01%" color="blue" trend="up" icon="👁️" />
                  <CardStat title="Site Visits" value="3,671" delta="-0.03%" color="purple" trend="down" icon="🚶" />
                  <CardStat title="New Users" value="156" delta="+15.03%" color="green" trend="up" icon="👤" />
                  <CardStat title="Active Users" value="2,318" delta="+6.08%" color="cyan" trend="up" icon="⚡" />
                </div>
              </section>

              {/* Charts Section */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-white/90">
                  Analytics Dashboard
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Chart */}
                  <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-white/90">Traffic Overview</h3>
                      <button className="text-sm text-white/60 hover:text-white transition">
                        View report →
                      </button>
                    </div>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trafficData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                          <XAxis dataKey="name" stroke="#aaa" />
                          <YAxis stroke="#aaa" />
                          <Tooltip />
                          <Line type="monotone" dataKey="users" stroke="#00bcd4" strokeWidth={2} />
                          <Line type="monotone" dataKey="views" stroke="#3f83f8" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Side Chart */}
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                    <h3 className="font-medium text-white/90 mb-4">User Engagement</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={engagementData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label
                          >
                            {engagementData.map((_, i) => (
                              <Cell key={i} fill={COLORS[i % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Small Charts */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
                    <h3 className="font-medium text-white/90 mb-4">Conversion Rate</h3>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={conversionData}>
                          <XAxis dataKey="name" stroke="#aaa" />
                          <YAxis stroke="#aaa" />
                          <Tooltip />
                          <Line type="monotone" dataKey="rate" stroke="#ff9800" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
                    <h3 className="font-medium text-white/90 mb-4">Bounce Rate</h3>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={bounceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                          <XAxis dataKey="name" stroke="#aaa" />
                          <YAxis stroke="#aaa" />
                          <Tooltip />
                          <Bar dataKey="rate" fill="#a855f7" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Wide Chart */}
                  <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-white/90">Performance Trends</h3>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 text-sm bg-white/10 rounded-lg hover:bg-white/20 transition">
                          Weekly
                        </button>
                        <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                          Monthly
                        </button>
                      </div>
                    </div>
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                          <XAxis dataKey="name" stroke="#aaa" />
                          <YAxis stroke="#aaa" />
                          <Tooltip />
                          <Line type="monotone" dataKey="metric" stroke="#00bcd4" strokeWidth={3} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </section>
            </main>

            <RightBar />
          </div>
        </div>
      </div>
    </div>
  );
}
