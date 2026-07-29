import React from "react";

export default function CloudDashboardViz() {
  return (
    <div className="bg-secondary p-4 space-y-3" style={{ height: 210 }}>
      <div className="flex gap-2">
        {[
          { label: "Uptime", value: "99.98%" },
          { label: "Latency", value: "142ms" },
          { label: "Transfer", value: "2.4TB" },
        ].map((m) => (
          <div key={m.label} className="flex-1 bg-background border border-border-light-8 rounded-sm p-2.5">
            <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-0.5">{m.label}</div>
            <div className="text-sm font-bold text-foreground font-mono">{m.value}</div>
          </div>
        ))}
      </div>
      <div className="bg-background border border-border-light-8 rounded-sm p-2.5">
        <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-2">CPU — us-east-1</div>
        <div className="flex items-end gap-px h-10">
          {[38, 52, 44, 68, 58, 78, 62, 48, 72, 82, 58, 42, 65, 74, 55, 48].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, background: i % 3 === 0 ? "rgb(var(--foreground))" : "rgb(var(--muted-foreground))" }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 bg-background border border-border-light-8 rounded-sm p-2.5">
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider">Instances</div>
          <div className="text-sm font-bold text-foreground font-mono">12 / 16</div>
        </div>
        <div className="flex-1 bg-background border border-border-light-8 rounded-sm p-2.5">
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider">Regions</div>
          <div className="text-sm font-bold text-foreground font-mono">4 active</div>
        </div>
        <div className="flex-1 bg-background border border-border-light-8 rounded-sm p-2.5">
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider">AZs</div>
          <div className="text-sm font-bold text-foreground font-mono">12 total</div>
        </div>
      </div>
    </div>
  );
}
