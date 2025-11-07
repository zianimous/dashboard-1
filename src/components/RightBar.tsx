"use client";

import React, { useState } from "react";
import { IconChevronRight, IconChevronLeft } from "./icons";

export function RightBar() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <aside
      className={`hidden xl:flex border-l border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 relative ${
        isCollapsed ? "xl:w-[64px]" : "xl:w-[280px]"
      } xl:shrink-0`}
    >
      {/* Sidebar Content */}
      <div className="w-full p-4 xl:p-5 space-y-6 xl:space-y-8 overflow-y-auto flex flex-col">
        {!isCollapsed ? (
          <>
            {/* Content Area */}
            <div className="flex-1">
              {/* Notifications */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-white/80">
                    Notifications
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10 transition-all"
                    >
                      You fixed a bug.
                    </li>
                  ))}
                </ul>
              </section>

              <hr className="border-white/10 my-4" />

              {/* Contacts */}
              <section>
                <h3 className="text-sm font-semibold text-white/80 mb-3">
                  Contacts
                </h3>
                <ul className="space-y-2 text-sm text-white/70">
                  {"Natalie, Drew, Andi, Koray, Kate".split(", ").map((name) => (
                    <li
                      key={name}
                      className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10 transition-all"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Toggle Button at Bottom */}
            <div className="mt-auto pt-4 border-t border-white/10">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`
                  w-full flex items-center justify-center gap-2
                  rounded-xl border border-white/20
                  bg-white/10 hover:bg-white/20 transition-all
                  text-white/70 hover:text-white
                  py-2 px-3 text-sm
                `}
                aria-label="Collapse sidebar"
              >
                <span>Collapse</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-full">
            {/* Collapsed Content */}
            <div className="flex-1 flex flex-col items-center space-y-6 pt-2">
              {/* Collapsed Notifications Icon */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center mb-2">
                  <span className="text-lg">🔔</span>
                </div>
                <span className="text-[10px] text-white/50">
                  Notifications
                </span>
              </div>

              {/* Collapsed Contacts Icon */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center mb-2">
                  <span className="text-lg">👥</span>
                </div>
                <span className="text-[10px] text-white/50">
                  Contacts
                </span>
              </div>
            </div>

            {/* Toggle Button at Bottom for Collapsed State */}
            <div className="mt-auto pt-4 border-t border-white/10">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`
                  w-full flex items-center justify-center
                  rounded-xl border border-white/20
                  bg-white/10 hover:bg-white/20 transition-all
                  text-white/70 hover:text-white
                  py-2 px-3
                `}
                aria-label="Expand sidebar"
              >
                <IconChevronLeft size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export default RightBar;