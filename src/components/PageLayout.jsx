"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { RightBar } from "./RightBar";

export default function PageLayout({ breadcrumb, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[--color-bg] to-[--color-bg-secondary] flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header breadcrumb={breadcrumb} />

        {/* Main Page Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Right Sidebar */}
      <RightBar />
    </div>
  );
}
