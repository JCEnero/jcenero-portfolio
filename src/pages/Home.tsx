import React from "react";
import { Link } from "react-router";
import Hero from "../components/home/Hero";
import FeaturedWork from "../components/home/FeaturedWork";

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedWork />
    </div>
  );
}
