import React from "react";
import { Linkedin, Github } from "lucide-react";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-8 pt-36 pb-28">
      <div className="max-w-[680px]">
        <p
          className="text-[11px] font-semibold text-muted-foreground tracking-[0.18em] uppercase mb-7"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Cloud Engineer &amp; DevOps Enthusiast
        </p>
        <h1
          className="text-[55px] font-black leading-[0.92] tracking-[-0.04em] text-foreground mb-9"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Hi, I&apos;m John Carl.
        </h1>
        <p className="text-[17px] text-muted-foreground leading-[1.75] max-w-[520px] mb-10">
          I architect cloud infrastructure and automate delivery pipelines for
          teams that can&apos;t afford downtime. Specializing in AWS, Kubernetes, and
          infrastructure-as-code — building systems that scale reliably and ship continuously.
        </p>
        <div className="flex items-center gap-6">
          <div className="w-10 h-px bg-foreground" />
          <a
            href="https://linkedin.com/in/jcenero"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[13px] font-medium text-foreground hover:text-muted-foreground transition-colors"
          >
            <Linkedin size={15} strokeWidth={1.75} />
            LinkedIn
          </a>
          <a
            href="https://github.com/jcenero"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[13px] font-medium text-foreground hover:text-muted-foreground transition-colors"
          >
            <Github size={15} strokeWidth={1.75} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
