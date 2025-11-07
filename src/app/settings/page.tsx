"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function SettingsPage() {
  const [open, setOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("general");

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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Settings" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6">
              {/* Settings Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    Settings
                  </h1>
                  <p className="text-white/60 text-sm">
                    Manage your account settings and preferences
                  </p>
                </div>
              </div>

              {/* Settings Content */}
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Settings Sidebar */}
                <div className="lg:w-64 bg-white/5 border border-white/10 rounded-2xl p-4 h-fit">
                  <nav className="space-y-1">
                    {[
                      { id: "general", name: "General", icon: "⚙️" },
                      { id: "account", name: "Account", icon: "👤" },
                      { id: "notifications", name: "Notifications", icon: "🔔" },
                      { id: "privacy", name: "Privacy & Security", icon: "🔒" },
                      { id: "appearance", name: "Appearance", icon: "🎨" },
                      { id: "billing", name: "Billing", icon: "💳" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                          activeTab === item.id
                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                            : "text-white/70 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{item.icon}</span>
                        {item.name}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Settings Panels */}
                <div className="flex-1 space-y-6">
                  {/* General Settings */}
                  {activeTab === "general" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">General Settings</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Language
                            </label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                              <option>English</option>
                              <option>French</option>
                              <option>Spanish</option>
                              <option>Arabic</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Timezone
                            </label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                              <option>GMT+1 (Central European Time)</option>
                              <option>GMT+0 (Greenwich Mean Time)</option>
                              <option>GMT-5 (Eastern Standard Time)</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-1">
                                Auto-save
                              </label>
                              <p className="text-white/60 text-xs">
                                Automatically save changes
                              </p>
                            </div>
                            <input type="checkbox" className="accent-cyan-500 w-5 h-5" defaultChecked />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Account Settings */}
                  {activeTab === "account" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Account Information</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                First Name
                              </label>
                              <input
                                type="text"
                                defaultValue="Moustafa"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                Last Name
                              </label>
                              <input
                                type="text"
                                defaultValue="Ziani"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Email
                            </label>
                            <input
                              type="email"
                              defaultValue="moustafa@example.com"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Phone
                            </label>
                            <input
                              type="tel"
                              defaultValue="+213 555 123 456"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                          </div>
                          <button className="h-10 px-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm">
                            Update Account
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Notification Settings */}
                  {activeTab === "notifications" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Notification Preferences</h3>
                        <div className="space-y-4">
                          {[
                            { label: "Email Notifications", description: "Receive updates via email", defaultChecked: true },
                            { label: "Push Notifications", description: "Receive browser notifications", defaultChecked: true },
                            { label: "SMS Notifications", description: "Receive text messages", defaultChecked: false },
                            { label: "Marketing Emails", description: "Receive promotional content", defaultChecked: false },
                            { label: "Security Alerts", description: "Important security updates", defaultChecked: true },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div>
                                <label className="block text-sm font-medium text-white/80 mb-1">
                                  {item.label}
                                </label>
                                <p className="text-white/60 text-xs">
                                  {item.description}
                                </p>
                              </div>
                              <input
                                type="checkbox"
                                className="accent-cyan-500 w-5 h-5"
                                defaultChecked={item.defaultChecked}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Privacy & Security */}
                  {activeTab === "privacy" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Privacy & Security</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-1">
                                Two-Factor Authentication
                              </label>
                              <p className="text-white/60 text-xs">
                                Add an extra layer of security
                              </p>
                            </div>
                            <input type="checkbox" className="accent-cyan-500 w-5 h-5" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-1">
                                Login Notifications
                              </label>
                              <p className="text-white/60 text-xs">
                                Get notified of new logins
                              </p>
                            </div>
                            <input type="checkbox" className="accent-cyan-500 w-5 h-5" defaultChecked />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Data Export
                            </label>
                            <p className="text-white/60 text-sm mb-3">
                              Download a copy of your personal data
                            </p>
                            <button className="h-10 px-6 bg-white/10 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-sm">
                              Export Data
                            </button>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2 text-red-400">
                              Delete Account
                            </label>
                            <p className="text-white/60 text-sm mb-3">
                              Permanently delete your account and all data
                            </p>
                            <button className="h-10 px-6 bg-red-500/20 border border-red-500/30 text-red-400 font-semibold rounded-xl hover:bg-red-500/30 transition-all text-sm">
                              Delete Account
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Appearance */}
                  {activeTab === "appearance" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Theme
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {[
                                { name: "Light", value: "light" },
                                { name: "Dark", value: "dark" },
                                { name: "System", value: "system" },
                              ].map((theme) => (
                                <button
                                  key={theme.value}
                                  className="p-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm hover:bg-white/10 transition-all"
                                >
                                  {theme.name}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-1">
                                Dark Mode
                              </label>
                              <p className="text-white/60 text-xs">
                                Use dark theme across the app
                              </p>
                            </div>
                            <input type="checkbox" className="accent-cyan-500 w-5 h-5" defaultChecked />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/80 mb-2">
                              Font Size
                            </label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                              <option>Small</option>
                              <option>Medium</option>
                              <option>Large</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Billing */}
                  {activeTab === "billing" && (
                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Billing Information</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                Card Number
                              </label>
                              <input
                                type="text"
                                placeholder="**** **** **** 1234"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                Expiry Date
                              </label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                CVC
                              </label>
                              <input
                                type="text"
                                placeholder="123"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">
                                Country
                              </label>
                              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                                <option>Algeria</option>
                                <option>United States</option>
                                <option>United Kingdom</option>
                                <option>France</option>
                              </select>
                            </div>
                          </div>
                          <button className="h-10 px-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm">
                            Update Payment Method
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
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