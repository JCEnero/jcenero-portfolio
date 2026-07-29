import React from "react";

export default function MonitoringViz() {
  const alerts = [
    { sev: "OK", msg: "API latency nominal", time: "2m ago" },
    { sev: "WARN", msg: "Node disk &gt; 80%", time: "15m ago" },
    { sev: "OK", msg: "Pod restarts: 0", time: "1h ago" },
  ];
  return (
    <div className="bg-secondary p-3 space-y-2" style={{ height: 244 }}>
      <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Alerts · production</div>
      {alerts.map((a, i) => (
        <div key={i} className="bg-background border border-border-light-8 rounded-sm p-2">
          <div className="flex items-center justify-between mb-0.5">
            <span
              className={`text-[8px] font-bold px-1.5 py-px rounded-sm ${
                a.sev === "OK" ? "bg-foreground text-background" : "bg-muted text-foreground"
              }`}
            >
              {a.sev}
            </span>
            <span className="text-[8px] text-muted-foreground">{a.time}</span>
          </div>
          <div
            className="text-[10px] text-foreground"
            dangerouslySetInnerHTML={{ __html: a.msg }}
          />
        </div>
      ))}
      <div className="bg-background border border-border-light-8 rounded-sm p-2">
        <div className="text-[8px] text-muted-foreground uppercase tracking-wider mb-1">Cluster health</div>
        <div className="flex items-end gap-px h-8">
          {[58, 72, 78, 68, 88, 82, 94, 78, 84, 90, 76, 68].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, background: h > 85 ? "rgb(var(--foreground))" : "rgb(var(--muted-foreground))" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
