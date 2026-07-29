import React from "react";
import Background from "../components/about/Background";
import Experience from "../components/about/Experience";
import TechStack from "../components/about/TechStack";
import Certifications from "../components/about/Certifications";
import Interests from "../components/about/Interests";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-8 pt-32 pb-36">
      <div className="mb-16">
        <p
          className="text-[11px] font-semibold text-muted-foreground tracking-[0.18em] uppercase mb-4"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          About
        </p>
        <h1
          className="text-[56px] font-black tracking-[-0.04em] text-foreground leading-none"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          John Carl Enero
        </h1>
      </div>

      <div className="grid grid-cols-5 gap-20">
        {/* Left: Bio + Timeline */}
        <div className="col-span-3 space-y-12">
          <Background />
          <Experience />
        </div>

        {/* Right: Stack + Certs + Interests */}
        <div className="col-span-2 space-y-10">
          <TechStack />
          <Certifications />
          <Interests />
        </div>
      </div>
    </div>
  );
}
