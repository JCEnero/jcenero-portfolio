import React from "react";

interface PhoneMockupProps {
  children: React.ReactNode;
}

export default function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div
      className="border-[3px] border-border-light-20 rounded-3xl overflow-hidden bg-card shadow-[0_1px_8px_rgba(0,0,0,0.06)] mx-auto"
      style={{ width: 196 }}
    >
      <div className="bg-foreground h-7 flex items-center justify-center">
        <div className="w-14 h-1.5 rounded-full bg-background/20" />
      </div>
      {children}
      <div className="bg-foreground h-6 flex items-center justify-center">
        <div className="w-8 h-1.5 rounded-full bg-background/20" />
      </div>
    </div>
  );
}
