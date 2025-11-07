"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function LogsPage() {
  const [open, setOpen] = React.useState(false);
  const [selectedLevel, setSelectedLevel] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const logLevels = {
    all: { label: "All Logs", count: 1248 },
    error: { label: "Errors", count: 23 },
    warning: { label: "Warnings", count: 45 },
    info: { label: "Info", count: 1156 },
    debug: { label: "Debug", count: 24 }
  };

  const logs = [
    {
      id: 1,
      level: "info",
      message: "User authentication successful for user@example.com",
      timestamp: "2024-01-15 14:23:45",
      service: "auth-service",
      duration: "125ms"
    },
    {
      id: 2,
      level: "warning",
      message: "API rate limit approaching for IP 192.168.1.1",
      timestamp: "2024-01-15 14:23:42",
      service: "api-gateway",
      duration: "12ms"
    },
    {
      id: 3,
      level: "error",
      message: "Database connection timeout after 5000ms",
      timestamp: "2024-01-15 14:23:40",
      service: "database",
      duration: "5012ms"
    },
    {
      id: 4,
      level: "info",
      message: "Cache miss for key: user_profile_12345",
      timestamp: "2024-01-15 14:23:38",
      service: "cache-service",
      duration: "5ms"
    },
    {
      id: 5,
      level: "debug",
      message: "WebSocket connection established with session_id: abc123",
      timestamp: "2024-01-15 14:23:35",
      service: "websocket",
      duration: "45ms"
    },
    {
      id: 6,
      level: "info",
      message: "Payment processed successfully - Transaction ID: TXN789123",
      timestamp: "2024-01-15 14:23:30",
      service: "payment-service",
      duration: "234ms"
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case "error": return "text-red-400 bg-red-500/20 border-red-500/30";
      case "warning": return "text-yellow-400 bg-yellow-500/20 border-yellow-500/30";
      case "info": return "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
      case "debug": return "text-purple-400 bg-purple-500/20 border-purple-500/30";
      default: return "text-gray-400 bg-gray-500/20 border-gray-500/30";
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesLevel = selectedLevel === "all" || log.level === selectedLevel;
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.service.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Logs" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6 overflow-x-hidden">
              {/* Logs Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    System Logs
                  </h1>
                  <p className="text-white/60 text-sm">
                    Monitor application events and errors in real-time
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="h-10 px-4 bg-white/10 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-sm">
                    Export Logs
                  </button>
                  <button className="h-10 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm">
                    Clear Logs
                  </button>
                </div>
              </div>

              {/* Logs Overview - Horizontal scroll on mobile */}
              <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 min-w-max sm:min-w-0">
                  {Object.entries(logLevels).map(([level, data]) => (
                    <div
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`bg-white/5 border rounded-2xl p-4 text-center cursor-pointer transition-all min-w-[120px] ${
                        selectedLevel === level
                          ? "border-cyan-500/50 bg-cyan-500/10"
                          : "border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <div className={`text-2xl font-bold mb-1 ${
                        level === 'error' ? 'text-red-400' :
                        level === 'warning' ? 'text-yellow-400' :
                        level === 'info' ? 'text-cyan-400' :
                        level === 'debug' ? 'text-purple-400' : 'text-white'
                      }`}>
                        {data.count}
                      </div>
                      <p className="text-white/60 text-sm">{data.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Filters and Search */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search logs by message or service..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div className="flex gap-3">
                  <select className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option>Last 24 hours</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Custom range</option>
                  </select>
                  <select className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option>All Services</option>
                    <option>auth-service</option>
                    <option>api-gateway</option>
                    <option>database</option>
                    <option>cache-service</option>
                  </select>
                </div>
              </div>

              {/* Logs Table - Horizontal scroll on mobile */}
              <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-white/10">
                  <h3 className="text-lg font-semibold text-white">Recent Logs</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-3 sm:p-4 text-white/60 text-sm font-medium">Level</th>
                        <th className="text-left p-3 sm:p-4 text-white/60 text-sm font-medium">Message</th>
                        <th className="text-left p-3 sm:p-4 text-white/60 text-sm font-medium">Service</th>
                        <th className="text-left p-3 sm:p-4 text-white/60 text-sm font-medium">Timestamp</th>
                        <th className="text-left p-3 sm:p-4 text-white/60 text-sm font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition">
                          <td className="p-3 sm:p-4">
                            <span className={`px-2 py-1 rounded text-xs font-medium border ${getLevelColor(log.level)}`}>
                              {log.level.toUpperCase()}
                            </span>
                          </td>
                          <td className="p-3 sm:p-4">
                            <p className="text-white text-sm max-w-[200px] sm:max-w-none truncate">
                              {log.message}
                            </p>
                          </td>
                          <td className="p-3 sm:p-4">
                            <span className="text-white/70 text-sm">{log.service}</span>
                          </td>
                          <td className="p-3 sm:p-4">
                            <span className="text-white/60 text-sm whitespace-nowrap">
                              {log.timestamp}
                            </span>
                          </td>
                          <td className="p-3 sm:p-4">
                            <span className="text-white/60 text-sm">{log.duration}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Real-time Logs */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Real-time Log Stream</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                    <span className="text-red-400 text-sm font-medium">Live</span>
                  </div>
                </div>
                <div className="bg-black/50 rounded-xl p-4 font-mono text-sm h-48 overflow-y-auto">
                  <div className="text-green-400">[INFO] System monitoring started at {new Date().toLocaleTimeString()}</div>
                  <div className="text-cyan-400">[INFO] Connected to log database</div>
                  <div className="text-yellow-400">[WARNING] High memory usage detected: 85%</div>
                  <div className="text-cyan-400">[INFO] User session created: user_id=789</div>
                  <div className="text-purple-400">[DEBUG] Cache refresh initiated</div>
                  <div className="text-cyan-400">[INFO] API request completed: /api/v1/users</div>
                  <div className="text-green-400">[INFO] Background tasks running normally</div>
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