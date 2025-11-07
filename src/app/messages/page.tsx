"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RightBar } from "@/components/RightBar";

export default function MessagesPage() {
  const [open, setOpen] = React.useState(false);
  const [selectedConversation, setSelectedConversation] = React.useState(0);
  const [newMessage, setNewMessage] = React.useState("");

  const conversations = [
    {
      id: 1,
      name: "Sarah Wilson",
      avatar: "https://i.pravatar.cc/150?img=1",
      lastMessage: "Hey! I've completed the design mockups",
      time: "2 min ago",
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: "Mike Chen",
      avatar: "https://i.pravatar.cc/150?img=5",
      lastMessage: "The API endpoints are ready for testing",
      time: "1 hour ago",
      unread: 0,
      online: true
    },
    {
      id: 3,
      name: "Emily Davis",
      avatar: "https://i.pravatar.cc/150?img=12",
      lastMessage: "Can we schedule a meeting for tomorrow?",
      time: "3 hours ago",
      unread: 1,
      online: false
    },
    {
      id: 4,
      name: "Alex Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=8",
      lastMessage: "Thanks for the quick response!",
      time: "5 hours ago",
      unread: 0,
      online: false
    },
    {
      id: 5,
      name: "Design Team",
      avatar: "https://i.pravatar.cc/150?img=25",
      lastMessage: "Jessica: New assets uploaded to the drive",
      time: "1 day ago",
      unread: 0,
      online: true
    }
  ];

  const messages = [
    { id: 1, sender: "them", text: "Hey Moustafa! I've completed the design mockups for the new dashboard.", time: "10:30 AM" },
    { id: 2, sender: "me", text: "That's great! Can you share the preview link?", time: "10:31 AM" },
    { id: 3, sender: "them", text: "Sure, here it is: https://figma.com/file/example", time: "10:32 AM" },
    { id: 4, sender: "me", text: "Looks amazing! The color scheme is perfect. Any thoughts on the dark mode version?", time: "10:33 AM" },
    { id: 5, sender: "them", text: "Working on it right now. Should have it ready by EOD.", time: "10:34 AM" },
    { id: 6, sender: "me", text: "Perfect! Let me know when it's ready.", time: "10:35 AM" }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    // Handle message sending logic here
    setNewMessage("");
  };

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
          <Header onToggleSidebar={() => setOpen(true)} breadcrumb="Messages" />

          <div className="flex flex-1">
            <main className="flex-1 p-4 sm:p-6 lg:p-10">
              <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)]">
                {/* Conversations Sidebar */}
                <div className="lg:w-80 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-white">Conversations</h2>
                    <button className="w-8 h-8 bg-cyan-500/20 border border-cyan-500/30 rounded-xl flex items-center justify-center hover:bg-cyan-500/30 transition">
                      +
                    </button>
                  </div>

                  {/* Search */}
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Search conversations..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  {/* Conversations List */}
                  <div className="flex-1 space-y-2 overflow-y-auto">
                    {conversations.map((conversation, index) => (
                      <div
                        key={conversation.id}
                        onClick={() => setSelectedConversation(index)}
                        className={`p-3 rounded-xl cursor-pointer transition-all ${
                          selectedConversation === index
                            ? "bg-cyan-500/20 border border-cyan-500/30"
                            : "bg-white/5 border border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={conversation.avatar}
                              alt={conversation.name}
                              className="w-12 h-12 rounded-xl object-cover"
                            />
                            {conversation.online && (
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-[#131a2a] rounded-full" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h3 className="text-white font-semibold text-sm truncate">
                                {conversation.name}
                              </h3>
                              <span className="text-white/40 text-xs">
                                {conversation.time}
                              </span>
                            </div>
                            <p className="text-white/60 text-xs truncate">
                              {conversation.lastMessage}
                            </p>
                          </div>
                          {conversation.unread > 0 && (
                            <div className="w-5 h-5 bg-cyan-500 text-white text-xs rounded-full flex items-center justify-center">
                              {conversation.unread}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex flex-col">
                  {/* Chat Header */}
                  <div className="p-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <img
                        src={conversations[selectedConversation].avatar}
                        alt={conversations[selectedConversation].name}
                        className="w-10 h-10 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="text-white font-semibold">
                          {conversations[selectedConversation].name}
                        </h3>
                        <p className="text-cyan-400 text-xs">
                          {conversations[selectedConversation].online ? "Online" : "Offline"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md rounded-2xl p-3 ${
                            message.sender === "me"
                              ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                              : "bg-white/10 border border-white/10 text-white"
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === "me" ? "text-cyan-100" : "text-white/40"
                          }`}>
                            {message.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-white/10">
                    <form onSubmit={handleSendMessage} className="flex gap-3">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <button
                        type="submit"
                        className="px-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all text-sm"
                      >
                        Send
                      </button>
                    </form>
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