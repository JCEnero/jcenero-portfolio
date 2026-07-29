import React from "react";

export default function Interests() {
  return (
    <div className="border-t border-border-light-10 pt-8">
      <h2
        className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-4"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Interests
      </h2>
      <p className="text-[13px] text-muted-foreground leading-[1.75]">
        Open-source tooling, platform engineering, SRE practices, and the intersection of developer
        experience and reliability. Outside work, I follow motorsports and experiment with home automation.
      </p>
    </div>
  );
}
