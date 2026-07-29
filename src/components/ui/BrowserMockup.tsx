import React from "react";

interface BrowserMockupProps {
  children: React.ReactNode;
}

export default function BrowserMockup({ children }: BrowserMockupProps) {
  return (
    <div className="border border-border-light-12 rounded overflow-hidden bg-card shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
      <div className="bg-secondary border-b border-border-light-8 px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-foreground/12" />
          <div className="w-2.5 h-2.5 rounded-full bg-foreground/12" />
          <div className="w-2.5 h-2.5 rounded-full bg-foreground/12" />
        </div>
        <div className="flex-1 bg-background border border-border-light-10 rounded-sm px-3 py-0.5 text-[10px] text-muted-foreground font-mono tracking-tight">
          infra.jcenero.cloud
        </div>
      </div>
      {children}
    </div>
  );
}
