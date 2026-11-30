import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedWebsites from './components/FeaturedWebsites';
import CuratedPlugins from './components/CuratedPlugins';
import BentoProfile from './components/BentoProfile';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import AllProjectsModal from './components/AllProjectsModal';
import ResumeModal from './components/ResumeModal';
import BackToTop from './components/BackToTop';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#111214] text-zinc-100 font-sans antialiased selection:bg-[#A3E635] selection:text-zinc-950">
      
      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Card */}
        <Hero />

        {/* Selected Work (4 Client Websites in 2-col Gallery) */}
        <FeaturedWebsites onSelectProject={(project) => setSelectedProject(project)} />

        {/* Engineering & Development (Plugins, Software & AI Cards) */}
        <CuratedPlugins
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAllProjects={() => setAllProjectsOpen(true)}
        />

        {/* Bento Grid Profile Section */}
        <BentoProfile />

        {/* About & Experience (Two Main Cards) */}
        <About onOpenResume={() => setResumeModalOpen(true)} />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer onOpenResume={() => setResumeModalOpen(true)} />

      {/* Project Detail Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Full Project Archive Modal */}
      {allProjectsOpen && (
        <AllProjectsModal
          onClose={() => setAllProjectsOpen(false)}
          onSelectProject={(project) => setSelectedProject(project)}
        />
      )}

      {/* Resume Modal */}
      {resumeModalOpen && (
        <ResumeModal onClose={() => setResumeModalOpen(false)} />
      )}

      {/* Back to Top */}
      <BackToTop />
    </div>
  );
}
