import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Skill {
  id: string;
  name: string;
}

export default function TechStack() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  async function fetchSkills() {
    try {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;
      setSkills(data || []);
    } catch (error) {
      console.error("Failed to fetch skills:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2
        className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-4"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Tech Stack
      </h2>
      {loading ? (
        <div className="text-[11px] text-muted-foreground">Loading...</div>
      ) : skills.length === 0 ? (
        <div className="text-[11px] text-muted-foreground">No skills listed.</div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="text-[11px] font-medium border border-border-light-15 text-foreground px-2.5 py-1 hover:bg-foreground hover:text-background hover:border-foreground transition-colors cursor-default"
            >
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
