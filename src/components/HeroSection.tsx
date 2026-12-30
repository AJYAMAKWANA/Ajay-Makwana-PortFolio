import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/data/portfolio";
import ResponsiveDemo from "./ResponsiveDemo";

const HeroSection = () => (
  <section id="home" className="pb-10 pt-10 md:pt-16">
    <h1 className="max-w-[19ch] font-display text-[2.6rem] font-black leading-[1.04] tracking-tight md:text-6xl">
      I write it once in React.{" "}
      <span className="text-primary sm:block">It runs on web and mobile.</span>
    </h1>
    <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
      I'm Ajay, a React.js and TypeScript developer at {profile.company} in
      Ahmedabad. With Capacitor, my websites become mobile apps too. Before
      this I worked on nine Flutter apps on Google Play, one with over 10 million
      downloads.
    </p>
    <div className="mt-7 flex flex-wrap gap-3">
      <a href="#projects" className="btn bg-primary text-primary-foreground hover:bg-primary/85">
        See my projects
        <ArrowDown className="h-5 w-5" aria-hidden />
      </a>
      <a href={profile.resume} download className="btn border-2 border-primary text-primary hover:bg-secondary">
        Download resume
        <Download className="h-5 w-5" aria-hidden />
      </a>
    </div>
    <div className="mt-12">
      <ResponsiveDemo />
    </div>
  </section>
);

export default HeroSection;
