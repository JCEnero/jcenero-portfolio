import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export default function Experience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperience();
  }, []);

  async function fetchExperience() {
    try {
      const { data, error } = await supabase
        .from("experience")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setExperiences(data || []);
    } catch (error) {
      console.error("Failed to fetch experience:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border-t border-border-light-10 pt-10">
      <h2
        className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-8"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Experience
      </h2>
      {loading ? (
        <div className="text-[11px] text-muted-foreground">Loading...</div>
      ) : experiences.length === 0 ? (
        <div className="text-[11px] text-muted-foreground">No experience entries yet.</div>
      ) : (
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="grid grid-cols-3 gap-6">
              <div className="pt-0.5">
                <div
                  className="text-[11px] text-muted-foreground"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {exp.period}
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-[14px] font-bold text-foreground mb-0.5">{exp.role}</div>
                <div className="text-[12px] text-muted-foreground mb-2">{exp.company}</div>
                <div className="text-[13px] text-muted-foreground leading-relaxed">{exp.description}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
