"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function ProfilePage() {
  const [open, setOpen] = React.useState(false);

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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Profile" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    User Profile
                  </h1>
                  <p className="text-white/60 text-sm">
                    View and edit your personal details
                  </p>
                </div>
                <button className="h-10 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm sm:text-base">
                  Edit Profile
                </button>
              </div>

              {/* Profile Card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-lg">
                <div className="flex-shrink-0">
                  <img
                    src="https://i.pravatar.cc/150?img=68"
                    alt="Profile"
                    className="w-32 h-32 rounded-2xl border-4 border-white/10 object-cover shadow-md"
                  />
                </div>
                <div className="flex-1 space-y-3">
                  <h2 className="text-xl font-bold text-white">Moustafa Ziani</h2>
                  <p className="text-white/60 text-sm">
                    Full-Stack Developer | Building scalable web apps
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-1 text-white/80">
                      Algeria 🇩🇿
                    </div>
                    <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-1 text-white/80">
                      moustafa@example.com
                    </div>
                    <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-1 text-white/80">
                      +213 555 123 456
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* About */}
                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white">About</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Passionate about crafting clean, efficient, and scalable web
                    applications. Experienced in React, Next.js, Laravel, and
                    DevOps. Focused on delivering top-quality user experiences
                    and high-performance solutions.
                  </p>
                </div>

                {/* Activity Summary */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-white">
                    Activity Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/70">Projects</span>
                      <span className="text-white font-semibold">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Completed Tasks</span>
                      <span className="text-white font-semibold">184</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Teams</span>
                      <span className="text-white font-semibold">3</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">Settings</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Dark Mode</span>
                    <input type="checkbox" className="accent-cyan-500 w-5 h-5" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Email Notifications</span>
                    <input type="checkbox" className="accent-cyan-500 w-5 h-5" defaultChecked />
                  </div>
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
