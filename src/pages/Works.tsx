import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import ProjectCard from "../components/works/ProjectCard";
import ProjectFilter from "../components/works/ProjectFilter";
import WorksCTA from "../components/works/WorksCTA";

interface Project {
  id: string;
  title: string;
  description: string;
  type: "browser" | "phone";
  tech: string[];
  year: string;
  category: string;
  viz: "cloud" | "cicd" | "monitoring";
  link?: string;
  github_link?: string;
}

export default function Works() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  }

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
      {/* Header */}
      <div className="mb-14">
        <p
          className="text-[11px] font-semibold text-muted-foreground tracking-[0.18em] uppercase mb-4"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Portfolio
        </p>
        <h1
          className="text-[56px] font-black tracking-[-0.04em] text-foreground leading-none mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Works
        </h1>
        <p className="text-[15px] text-muted-foreground max-w-[480px]">
          Infrastructure projects, DevOps tooling, and cloud-native systems built in production.
        </p>
      </div>

      {/* Filter tabs */}
      <ProjectFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        projectCount={filtered.length}
      />

      {/* Project grid */}
      {loading ? (
        <div className="text-center py-24">
          <p className="text-[13px] text-muted-foreground">Loading projects...</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-24">
          <p className="text-[13px] text-muted-foreground">No projects in this category yet.</p>
        </div>
      )}

      {/* Bottom CTA */}
      <WorksCTA />
    </div>
  );
}
