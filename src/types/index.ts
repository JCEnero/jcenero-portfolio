export type Page = "home" | "about" | "blog" | "works";

export interface Project {
  id: number;
  title: string;
  description: string;
  type: "browser" | "phone";
  tech: string[];
  year: string;
  category: string;
  viz: "cloud" | "cicd" | "monitoring";
  link?: string;
  github_link?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  desc: string;
}
