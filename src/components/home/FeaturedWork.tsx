import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { supabase } from "../../lib/supabase";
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
  featured: boolean;
}

export default function FeaturedWork() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProjects();
  }, []);

  async function fetchFeaturedProjects() {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("featured", true)
        .order("position", { ascending: true })
        .limit(3);

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-8 pb-36">
      <div className="flex items-end justify-between mb-10 border-t border-border-light-10 pt-10">
        <div>
          <h2
            className="text-[22px] font-black tracking-[-0.03em] text-foreground"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Featured Work
          </h2>
          <p className="text-[12px] text-muted-foreground mt-1">Selected infrastructure projects</p>
        </div>
        <Link
          to="/works"
          className="flex items-center gap-1.5 text-[12px] font-medium text-foreground hover:gap-2.5 transition-all"
        >
          View all <ArrowRight size={13} />
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.id} className="group cursor-pointer">
              {p.image_url ? (
                <div className="relative w-full h-72 overflow-hidden rounded-lg border border-border">
                  <img
                    src={p.image_url}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : p.type === "phone" ? (
                <PhoneMockup>
                  <MonitoringViz />
                </PhoneMockup>
              ) : p.viz === "cicd" ? (
                <BrowserMockup>
                  <CIPipelineViz />
                </BrowserMockup>
              ) : (
                <BrowserMockup>
                  <CloudDashboardViz />
                </BrowserMockup>
              )}
              <div className="mt-5 px-0.5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="text-[13px] font-bold text-foreground leading-snug"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {p.title}
                  </h3>
                  <span
                    className="text-[10px] text-muted-foreground font-mono shrink-0 mt-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {p.year}
                  </span>
                </div>
                <p className="text-[12px] text-muted-foreground leading-relaxed mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-medium bg-secondary text-muted-foreground px-2 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
