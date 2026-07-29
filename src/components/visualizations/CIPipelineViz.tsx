import React from "react";

export default function CIPipelineViz() {
  const stages = ["Source", "Build", "Test", "Deploy"];
  const jobs = [
    { name: "docker-build", status: "done", time: "1m 42s" },
    { name: "unit-tests", status: "done", time: "3m 11s" },
    { name: "k8s-deploy", status: "running", time: "0m 38s" },
  ];
  return (
    <div className="bg-secondary p-4" style={{ height: 210 }}>
      <div className="text-[9px] text-muted-foreground uppercase tracking-wider mb-3">
        main&nbsp;&rarr;&nbsp;production &nbsp;·&nbsp; #247
      </div>
      <div className="flex items-start gap-0 mb-5">
        {stages.map((s, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-bold transition-colors ${
                  i < 2
                    ? "border-foreground bg-foreground text-background"
                    : i === 2
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground bg-background text-foreground"
                }`}
              >
                {i < 3 ? "✓" : "▶"}
              </div>
              <div className="text-[8px] text-muted-foreground whitespace-nowrap">{s}</div>
            </div>
            {i < stages.length - 1 && (
              <div
                className="w-10 h-px mb-4"
                style={{ background: i < 2 ? "rgb(var(--foreground))" : "rgb(var(--muted-foreground))" }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        {jobs.map((job, i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-background border border-border-light-8 rounded-sm px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  job.status === "done" ? "bg-foreground" : "bg-muted-foreground animate-pulse"
                }`}
              />
              <span className="text-[10px] font-mono text-foreground">{job.name}</span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">{job.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
