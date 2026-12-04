"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  ChevronDown,
  Check,
  Copy,
  ExternalLink,
  Bell,
  Sparkles,
  Wifi,
} from "lucide-react";
import {
  MENU_SECTIONS,
  MORE_SECTIONS,
  NOTIFICATIONS,
  CONTACT_INFO,
} from "@/data/portfolioData";

export default function TopMenuBar({ onSelectSection, onGoHome, onOpenSpotlight }) {
  const [dateTime, setDateTime] = useState("");
  const [activePopover, setActivePopover] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const datePart = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      const timePart = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setDateTime(`${datePart}  ${timePart}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const togglePopover = (name) => {
    setActivePopover((prev) => (prev === name ? null : name));
  };

  const linkedinUrl = CONTACT_INFO.linkedin.startsWith("http")
    ? CONTACT_INFO.linkedin
    : `https://${CONTACT_INFO.linkedin}`;

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 h-8 px-3 flex items-center justify-between bg-[#fffaf6]/75 backdrop-blur-xl border-b border-[#b98681]/25 text-[12.5px] text-[#2c2827] select-none overflow-visible"
    >
      {/* Left Side: S Logo + Bold Portfolio + Sections */}
      <div className="flex items-center gap-1 min-w-0">
        <button
          onClick={() => {
            setActivePopover(null);
            onGoHome();
          }}
          className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-[#c88a84]/15 transition cursor-pointer shrink-0"
          title="Return to Desktop Home"
        >
          <img
            src="/images/S.png"
            alt="S Logo"
            className="w-4 h-4 object-contain"
          />
          <span className="font-bold tracking-tight">Portfolio</span>
        </button>

        <nav className="hidden lg:flex items-center gap-0.5">
          {MENU_SECTIONS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePopover(null);
                onSelectSection(item.id);
              }}
              className="px-2 py-0.5 rounded hover:bg-[#c88a84]/15 transition cursor-pointer font-medium whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}

          {/* More Dropdown */}
          <div className="relative">
            <button
              onClick={() => togglePopover("more")}
              className={`flex items-center gap-0.5 px-2 py-0.5 rounded transition cursor-pointer font-medium whitespace-nowrap ${
                activePopover === "more" ? "bg-[#c88a84]/20" : "hover:bg-[#c88a84]/15"
              }`}
            >
              More <ChevronDown className="w-3 h-3 opacity-75" />
            </button>

            {activePopover === "more" && (
              <div className="absolute left-0 top-full mt-1.5 w-48 rounded-xl bg-[#fffaf6]/95 backdrop-blur-xl border border-[#b98681]/35 shadow-xl py-1.5 z-[70]">
                {MORE_SECTIONS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePopover(null);
                      onSelectSection(item.id);
                    }}
                    className="w-full text-left px-3.5 py-1.5 text-[12.5px] font-medium hover:bg-[#f4d6d9]/65 transition cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Right Side: Status Pill (AirDrop), Spotlight Search, Live Clock */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="relative">
          <button
            onClick={() => togglePopover("airdrop")}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#b98681]/35 transition cursor-pointer ${
              activePopover === "airdrop"
                ? "bg-[#f4d6d9]/80"
                : "bg-white/60 hover:bg-[#f4d6d9]/50"
            }`}
            title="Open AirDrop Contact Card"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Wifi className="w-3 h-3 text-[#2c2827]/80 hidden sm:inline" />
            <span className="text-[11.5px] font-semibold hidden xl:inline">
              {CONTACT_INFO.status}
            </span>
          </button>

          {activePopover === "airdrop" && (
            <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-[#fffaf6]/95 backdrop-blur-xl border border-[#b98681]/35 shadow-xl p-4 z-[70]">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/images/sam.jpg"
                  alt={CONTACT_INFO.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#c88a84]"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm">{CONTACT_INFO.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                      AirDrop
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c514e] line-clamp-2">
                    {CONTACT_INFO.role}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <button
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#f8f3ee] hover:bg-[#f4d6d9]/60 border border-[#b98681]/25 transition cursor-pointer"
                >
                  <span className="truncate font-medium">{CONTACT_INFO.email}</span>
                  {copiedEmail ? (
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#5c514e]" />
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 py-1.5 rounded-xl bg-[#2c2827] text-white font-semibold hover:opacity-90 transition"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 py-1.5 rounded-xl bg-[#c88a84] text-white font-semibold hover:opacity-90 transition"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Spotlight Search Button */}
        <button
          onClick={() => {
            setActivePopover(null);
            onOpenSpotlight();
          }}
          className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-[#c88a84]/15 transition cursor-pointer"
          title="Spotlight Search (Cmd + K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline text-[10.5px] px-1 rounded bg-[#2c2827]/10 font-semibold">
            ⌘K
          </span>
        </button>

        {/* Live Date & Time -> Opens Notification Drawer */}
        <div className="relative">
          <button
            onClick={() => togglePopover("notifications")}
            className={`px-2 py-0.5 rounded font-semibold transition cursor-pointer whitespace-nowrap ${
              activePopover === "notifications"
                ? "bg-[#c88a84]/20"
                : "hover:bg-[#c88a84]/15"
            }`}
            title="View Notifications"
          >
            {dateTime || "Fri Dec 4  10:47 PM"}
          </button>

          {activePopover === "notifications" && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl bg-[#fffaf6]/95 backdrop-blur-xl border border-[#b98681]/35 shadow-xl p-3.5 z-[70]">
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="font-bold text-xs flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[#c88a84]" /> Notification Center
                </span>
                <span className="text-[10.5px] text-[#5c514e]">SamiaOS</span>
              </div>

              <div className="space-y-2">
                {NOTIFICATIONS.map((note) => (
                  <div
                    key={note.id}
                    className="p-2.5 rounded-xl bg-[#f8f3ee] border border-[#b98681]/25"
                  >
                    <div className="flex items-center justify-between text-[10.5px] text-[#5c514e] mb-0.5">
                      <span className="font-semibold flex items-center gap-1 text-[#c88a84]">
                        <Sparkles className="w-3 h-3" /> {note.app}
                      </span>
                      <span>{note.time}</span>
                    </div>
                    <p className="font-bold text-xs mb-0.5">{note.title}</p>
                    <p className="text-[11px] text-[#5c514e] leading-snug">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}