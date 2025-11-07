"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function SupportPage() {
  const [open, setOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("tickets");

  const tickets = [
    {
      id: "TKT-001",
      subject: "Login issues on mobile app",
      status: "open",
      priority: "high",
      lastUpdate: "2 hours ago",
      assignee: "Support Team"
    },
    {
      id: "TKT-002",
      subject: "Payment gateway integration",
      status: "in-progress",
      priority: "medium",
      lastUpdate: "1 day ago",
      assignee: "Tech Team"
    },
    {
      id: "TKT-003",
      subject: "Feature request: Dark mode",
      status: "pending",
      priority: "low",
      lastUpdate: "3 days ago",
      assignee: "Product Team"
    },
    {
      id: "TKT-004",
      subject: "API rate limiting questions",
      status: "resolved",
      priority: "medium",
      lastUpdate: "1 week ago",
      assignee: "Support Team"
    }
  ];

  const faqs = [
    {
      question: "How do I reset my password?",
      answer: "Go to Settings > Account > Change Password. You'll receive an email with reset instructions."
    },
    {
      question: "Where can I find API documentation?",
      answer: "Our complete API documentation is available at https://docs.yourapp.com/api"
    },
    {
      question: "How to enable two-factor authentication?",
      answer: "Navigate to Settings > Security > Two-Factor Authentication and follow the setup wizard."
    },
    {
      question: "What are the system requirements?",
      answer: "Our app supports Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+. Mobile apps require iOS 14+ or Android 10+."
    }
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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Support" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6">
              {/* Support Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    Support Center
                  </h1>
                  <p className="text-white/60 text-sm">
                    Get help and support for any issues you encounter
                  </p>
                </div>
                <button className="h-10 px-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm">
                  New Ticket
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {[
                  { label: "Open Tickets", value: "12", color: "from-orange-500 to-red-500" },
                  { label: "In Progress", value: "8", color: "from-yellow-500 to-amber-500" },
                  { label: "Resolved", value: "24", color: "from-green-500 to-emerald-500" },
                  { label: "Avg Response", value: "2.4h", color: "from-cyan-500 to-blue-500" },
                ].map((stat, index) => (
                  <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <span className="text-white font-bold text-lg">{stat.value}</span>
                    </div>
                    <p className="text-white/60 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="flex gap-2 border-b border-white/10 pb-2">
                {["tickets", "faq", "contact"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Tickets Tab */}
              {activeTab === "tickets" && (
                <div className="space-y-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Support Tickets</h3>
                    <div className="space-y-3">
                      {tickets.map((ticket) => (
                        <div key={ticket.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                          <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${
                              ticket.status === 'open' ? 'bg-green-400' :
                              ticket.status === 'in-progress' ? 'bg-yellow-400' :
                              ticket.status === 'pending' ? 'bg-orange-400' : 'bg-gray-400'
                            }`} />
                            <div>
                              <h4 className="text-white font-semibold text-sm">{ticket.subject}</h4>
                              <p className="text-white/60 text-xs">{ticket.id} • {ticket.lastUpdate}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              ticket.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                              ticket.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {ticket.priority}
                            </span>
                            <span className="text-white/60 text-sm">{ticket.assignee}</span>
                            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                              View
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* FAQ Tab */}
              {activeTab === "faq" && (
                <div className="space-y-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                      {faqs.map((faq, index) => (
                        <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-4">
                          <h4 className="text-white font-semibold text-sm mb-2">{faq.question}</h4>
                          <p className="text-white/60 text-sm">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Tab */}
              {activeTab === "contact" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Contact Support</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Subject</label>
                        <input
                          type="text"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          placeholder="Brief description of your issue"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Priority</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                          <option>Critical</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/80 mb-2">Description</label>
                        <textarea
                          rows={6}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          placeholder="Please provide detailed information about your issue..."
                        />
                      </div>
                      <button className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all">
                        Submit Ticket
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Support Channels</h3>
                      <div className="space-y-3">
                        {[
                          { channel: "Email Support", value: "support@yourapp.com", response: "Within 2 hours" },
                          { channel: "Live Chat", value: "Available 24/7", response: "Instant" },
                          { channel: "Phone Support", value: "+1 (555) 123-4567", response: "Within 15 min" },
                          { channel: "Documentation", value: "docs.yourapp.com", response: "Self-service" },
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                            <div>
                              <p className="text-white font-medium text-sm">{item.channel}</p>
                              <p className="text-white/60 text-xs">{item.value}</p>
                            </div>
                            <span className="text-cyan-400 text-xs font-medium">{item.response}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
                      <div className="space-y-2">
                        {[
                          { service: "API", status: "operational", uptime: "99.9%" },
                          { service: "Database", status: "operational", uptime: "99.8%" },
                          { service: "CDN", status: "degraded", uptime: "95.2%" },
                          { service: "Authentication", status: "operational", uptime: "99.7%" },
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-white text-sm">{item.service}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-white/60 text-xs">{item.uptime}</span>
                              <span className={`px-2 py-1 rounded text-xs ${
                                item.status === 'operational' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {item.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </main>

            {/* Right Bar */}
            <RightBar />
          </div>
        </div>
      </div>
    </div>
  );
}