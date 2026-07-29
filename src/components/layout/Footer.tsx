import React from "react";
import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border-light-8 py-8">
      <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
        <span
          className="text-[12px] text-muted-foreground"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          jcenero &copy; {new Date().getFullYear()}
        </span>
        <div className="flex items-center gap-5">
          <a
            href="https://linkedin.com/in/jcenero"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin size={14} strokeWidth={1.75} />
          </a>
          <a
            href="https://github.com/jcenero"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github size={14} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
