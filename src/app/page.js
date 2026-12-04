"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import TopMenuBar from "@/components/TopMenuBar";
import DesktopHome from "@/components/DesktopHome";
import ProjectWindow from "@/components/ProjectWindow";
import SectionWindow from "@/components/SectionWindow";
import ProjectDock from "@/components/ProjectDock";
import SpotlightSearch from "@/components/SpotlightSearch";

export default function HomePage() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);

  const handleGoHome = () => {
    setActiveProject(null);
    setActiveSection(null);
  };

  const handleOpenProject = (project) => {
    setActiveSection(null);
    setActiveProject(project);
  };

  const handleSelectSection = (sectionId) => {
    setActiveProject(null);
    setActiveSection(sectionId);
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#f8f3ee] via-[#f5cfc3]/55 to-[#e7b5dc]/45 flex flex-col justify-between pt-14 pb-28 px-4">
      {/* Soft Decorative Wallpaper Orbs */}
      <div className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full bg-[#f5cfc3]/50 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -right-24 w-96 h-96 rounded-full bg-[#e7b5dc]/40 blur-3xl" />

      {/* macOS Top Menu Bar */}
      <TopMenuBar
        onSelectSection={handleSelectSection}
        onGoHome={handleGoHome}
        onOpenSpotlight={() => setIsSpotlightOpen(true)}
      />

      {/* Center Desktop Workspace */}
      <section className="relative z-10 flex-1 flex items-center justify-center my-auto py-4">
        <AnimatePresence mode="wait">
          {activeProject ? (
            <ProjectWindow
              key={activeProject.id}
              project={activeProject}
              onClose={handleGoHome}
            />
          ) : activeSection ? (
            <SectionWindow
              key={activeSection}
              sectionId={activeSection}
              onClose={handleGoHome}
              onOpenProject={handleOpenProject}
            />
          ) : (
            <DesktopHome
              key="desktop-home"
              onSelectSection={handleSelectSection}
              onOpenProject={handleOpenProject}
            />
          )}
        </AnimatePresence>
      </section>

      {/* Spotlight Search Modal (Cmd + K) */}
      <SpotlightSearch
        isOpen={isSpotlightOpen}
        onClose={() => setIsSpotlightOpen(false)}
        onSelectSection={handleSelectSection}
        onOpenProject={handleOpenProject}
      />

      {/* Bottom Magnifying Project Dock */}
      <ProjectDock
        openProjectId={activeProject?.id}
        onOpenProject={handleOpenProject}
      />
    </main>
  );
}