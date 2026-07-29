import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export default function Certifications() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertifications();
  }, []);

  async function fetchCertifications() {
    try {
      const { data, error } = await supabase
        .from("certifications")
        .select("*")
        .order("year", { ascending: false });

      if (error) throw error;
      setCertifications(data || []);
    } catch (error) {
      console.error("Failed to fetch certifications:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border-t border-border-light-10 pt-8">
      <h2
        className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-5"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Certifications
      </h2>
      {loading ? (
        <div className="text-[11px] text-muted-foreground">Loading...</div>
      ) : certifications.length === 0 ? (
        <div className="text-[11px] text-muted-foreground">No certifications yet.</div>
      ) : (
        <div className="space-y-4">
          {certifications.map((c) => (
            <div key={c.id} className="border-l border-border-light-15 pl-4">
              <div className="text-[12px] font-semibold text-foreground leading-snug">{c.name}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                {c.issuer}&nbsp;·&nbsp;{c.year}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
