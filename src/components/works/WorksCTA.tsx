import React from "react";
import { ArrowRight } from "lucide-react";

export default function WorksCTA() {
  return (
    <div className="border-t border-border-light-10 mt-20 pt-14 flex items-center justify-between">
      <div>
        <h3
          className="text-[18px] font-black tracking-[-0.03em] text-foreground mb-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Want to work together?
        </h3>
        <p className="text-[13px] text-muted-foreground">Open to new infrastructure and platform engineering opportunities.</p>
      </div>
      <a
        href="https://linkedin.com/in/jcenero"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-3 border border-foreground text-foreground text-[13px] font-semibold px-6 py-3 hover:bg-foreground hover:text-background transition-colors shrink-0"
      >
        Get in touch <ArrowRight size={14} />
      </a>
    </div>
  );
}
