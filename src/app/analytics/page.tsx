"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function AnalyticsPage() {
  const [open, setOpen] = React.useState(false);
  const [timeRange, setTimeRange] = React.useState("month");

  // Mock data for charts and metrics
  const metrics = {
    visitors: { current: 12480, previous: 9840, change: 26.8 },
    pageViews: { current: 38720, previous: 31250, change: 23.9 },
    bounceRate: { current: 32.4, previous: 38.1, change: -14.9 },
    avgSession: { current: 4.2, previous: 3.8, change: 10.5 },
  };

  const trafficSources = [
    { source: "Organic Search", value: 45, color: "from-cyan-500 to-blue-500" },
    { source: "Direct", value: 25, color: "from-purple-500 to-pink-500" },
    { source: "Social Media", value: 18, color: "from-green-500 to-emerald-500" },
    { source: "Referral", value: 12, color: "from-orange-500 to-red-500" },
  ];

  const topPages = [
    { page: "/dashboard", visits: 8420, growth: 12.4 },
    { page: "/profile", visits: 6320, growth: 8.2 },
    { page: "/settings", visits: 4210, growth: 15.7 },
    { page: "/projects", visits: 3850, growth: -2.1 },
  ];

  const devices = [
    { device: "Desktop", percentage: 62, icon: "💻" },
    { device: "Mobile", percentage: 34, icon: "📱" },
    { device: "Tablet", percentage: 4, icon: "📱" },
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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Analytics" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6">
              {/* Analytics Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    Analytics Dashboard
                  </h1>
                  <p className="text-white/60 text-sm">
                    Monitor your application performance and user behavior
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select 
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="week">Last 7 days</option>
                    <option value="month">Last 30 days</option>
                    <option value="quarter">Last 90 days</option>
                    <option value="year">Last year</option>
                  </select>
                  <button className="h-10 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm">
                    Export Report
                  </button>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(metrics).map(([key, data]) => (
                  <div key={key} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white/60 text-sm font-medium capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </h3>
                      <span className={`text-xs font-semibold ${
                        data.change >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {data.change >= 0 ? '↑' : '↓'} {Math.abs(data.change)}%
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">
                      {key === 'avgSession' ? `${data.current}m` : data.current.toLocaleString()}
                    </p>
                    <p className="text-white/40 text-xs">
                      vs {key === 'avgSession' ? `${data.previous}m` : data.previous.toLocaleString()} previous
                    </p>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Traffic Chart */}
                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-white">Traffic Overview</h3>
                    <div className="flex gap-2 text-sm">
                      {['Visitors', 'Page Views'].map((item) => (
                        <button
                          key={item}
                          className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white transition"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="h-64 flex items-end justify-between gap-2">
                    {[65, 80, 45, 60, 75, 90, 85, 70, 95, 65, 80, 75].map((height, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg transition-all hover:opacity-80"
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-white/40 text-xs mt-2">
                          {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Traffic Sources */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Traffic Sources</h3>
                  <div className="space-y-4">
                    {trafficSources.map((source, index) => (
                      <div key={source.source} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/70">{source.source}</span>
                          <span className="text-white font-semibold">{source.value}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full bg-gradient-to-r ${source.color} transition-all`}
                            style={{ width: `${source.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Pages */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Top Pages</h3>
                  <div className="space-y-4">
                    {topPages.map((page, index) => (
                      <div key={page.page} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{page.page}</p>
                            <p className="text-white/40 text-xs">{page.visits.toLocaleString()} visits</p>
                          </div>
                        </div>
                        <span className={`text-xs font-semibold ${
                          page.growth >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {page.growth >= 0 ? '↑' : '↓'} {Math.abs(page.growth)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Device Distribution */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Device Distribution</h3>
                  <div className="space-y-4">
                    {devices.map((device) => (
                      <div key={device.device} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{device.icon}</span>
                          <span className="text-white font-medium text-sm">{device.device}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-semibold text-sm">{device.percentage}%</p>
                          <p className="text-white/40 text-xs">of traffic</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Performance</h3>
                  <div className="space-y-4">
                    {[
                      { metric: "Page Load Time", value: "1.2s", status: "good" },
                      { metric: "First Contentful Paint", value: "0.8s", status: "good" },
                      { metric: "Largest Contentful Paint", value: "2.1s", status: "average" },
                      { metric: "Interaction to Next Paint", value: "120ms", status: "excellent" },
                    ].map((item) => (
                      <div key={item.metric} className="flex items-center justify-between">
                        <span className="text-white/70 text-sm">{item.metric}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold text-sm">{item.value}</span>
                          <div className={`w-2 h-2 rounded-full ${
                            item.status === 'excellent' ? 'bg-green-400' :
                            item.status === 'good' ? 'bg-cyan-400' :
                            item.status === 'average' ? 'bg-yellow-400' : 'bg-red-400'
                          }`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Real-time Activity */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">Real-time Activity</h3>
                <div className="space-y-3">
                  {[
                    { user: "Sarah Johnson", action: "viewed dashboard", time: "2 min ago" },
                    { user: "Mike Chen", action: "updated profile", time: "5 min ago" },
                    { user: "Alex Rodriguez", action: "created new project", time: "8 min ago" },
                    { user: "Emily Davis", action: "completed task", time: "12 min ago" },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-xs font-semibold">
                        {activity.user.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm">
                          <span className="font-semibold">{activity.user}</span> {activity.action}
                        </p>
                        <p className="text-white/40 text-xs">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>

            {/* Right Bar */}
            <RightBar />
          </div>
        </div>
      </div>
    </div>
  );
}