import React from "react";

export default function Background() {
  return (
    <div>
      <h2
        className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-5"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Background
      </h2>
      <div className="space-y-4 text-[15px] text-muted-foreground leading-[1.75]">
        <p>
          I&apos;m a Cloud Engineer and DevOps practitioner based in the Philippines with over five
          years of experience designing and maintaining distributed systems on AWS, Azure, and GCP.
        </p>
        <p>
          My focus is on building infrastructure that gets out of the way — reliable, observable,
          and straightforward to change. The best infrastructure is the kind your team never has
          to think about.
        </p>
        <p>
          Before going deep on cloud, I spent two years as a backend developer, which gave me a
          solid foundation for understanding what infrastructure needs to support at the application
          level. That perspective shapes how I approach platform engineering and developer experience.
        </p>
      </div>
    </div>
  );
}
