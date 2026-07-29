import React, { useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../app/components/ui/dialog";
import BrowserMockup from "../ui/BrowserMockup";
import PhoneMockup from "../ui/PhoneMockup";
import CloudDashboardViz from "../visualizations/CloudDashboardViz";
import CIPipelineViz from "../visualizations/CIPipelineViz";
import MonitoringViz from "../visualizations/MonitoringViz";

interface Project {
  id: string;
  title: string;
  description: string;
  type: "browser" | "phone";
  tech: string[];
  year: string;
  category: string;
  viz: "cloud" | "cicd" | "monitoring";
  image_url?: string | null;
  link?: string;
  github_link?: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [showUnavailableModal, setShowUnavailableModal] = useState(false);

  const handleProjectClick = () => {
    if (!project.link) {
      setShowUnavailableModal(true);
    } else {
      window.open(project.link, '_blank');
    }
  };

  const handleGithubClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (project.github_link) {
      window.open(project.github_link, '_blank');
    }
  };

  return (
    <div className="group cursor-pointer relative" onClick={handleProjectClick}>
      {/* GitHub Icon Overlay */}
      {project.github_link && (
        <button
          onClick={handleGithubClick}
          className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors shadow-md"
          title="View on GitHub"
        >
          <Github className="h-5 w-5 text-foreground" />
        </button>
      )}

      {/* Mockup or Uploaded Image */}
      {project.image_url ? (
        <div className="relative w-full h-80 overflow-hidden rounded-lg border border-border">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : project.type === "phone" ? (
        <PhoneMockup>
          <MonitoringViz />
        </PhoneMockup>
      ) : project.viz === "cicd" ? (
        <BrowserMockup>
          <CIPipelineViz />
        </BrowserMockup>
      ) : (
        <BrowserMockup>
          <CloudDashboardViz />
        </BrowserMockup>
      )}

      {/* Meta */}
      <div className="mt-6 px-0.5">
        {/* Category + year row */}
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[9px] font-bold tracking-[0.15em] uppercase text-muted-foreground"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {project.category}
          </span>
          <span
            className="text-[10px] text-muted-foreground font-mono"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-[15px] font-bold text-foreground tracking-[-0.02em] leading-snug mb-2 group-hover:underline underline-offset-2 decoration-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-[12px] text-muted-foreground leading-relaxed mb-4">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] font-medium bg-secondary text-muted-foreground px-2 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-2">
          {project.link && (
            <button className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
              <ExternalLink size={12} />
              Live
            </button>
          )}
        </div>
      </div>

      {/* Unavailable Modal */}
      <Dialog open={showUnavailableModal} onOpenChange={setShowUnavailableModal}>
        <DialogContent>
          <button
            onClick={() => setShowUnavailableModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none z-50"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
          <DialogHeader>
            <DialogTitle>Project Not Available</DialogTitle>
            <DialogDescription>
              This project is not currently available online. Check back later or view the source code on GitHub if available.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
