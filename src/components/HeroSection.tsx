import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/data/portfolio";
import Photo from "./Photo";
import ResponsiveDemo from "./ResponsiveDemo";

const facts = [
  { value: "4+", label: "years of experience" },
  { value: "9", label: "apps on Google Play" },
  { value: "10M+", label: "downloads on the biggest" },
];

const HeroSection = () => (
  <section id="home" className="pb-10 lg:pt-16">
    {/* On phones and tablets this is a dark panel that runs under the top bar */}
    <div className="-mx-5 -mt-16 rounded-b-[2.25rem] bg-side px-5 pb-9 pt-5 text-white md:-mx-10 md:px-10 lg:mx-0 lg:mt-0 lg:rounded-none lg:bg-transparent lg:p-0 lg:text-foreground">
      <div className="lg:hidden">
        <Photo className="h-28 w-28 rounded-[1.75rem] ring-4 ring-white/15" />
        <p className="mt-4 font-display text-2xl font-extrabold">{profile.name}</p>
        <p className="text-white/80">{profile.role}</p>
      </div>
      <h1 className="mt-7 max-w-[19ch] font-display text-[2.6rem] font-black leading-[1.04] tracking-tight md:text-6xl lg:mt-0">
        I write it once in React.{" "}
        <span className="text-coral sm:block lg:text-primary">It runs on web and mobile.</span>
      </h1>
      <p className="mt-5 hidden max-w-[58ch] text-lg leading-relaxed text-muted-foreground lg:block">
        I'm Ajay, a React.js and TypeScript developer at {profile.company} in
        Ahmedabad. With Capacitor, my websites become mobile apps too. Before
        this I worked on nine Flutter apps on Google Play, one with over 10 million
        downloads.
      </p>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-white/85 lg:hidden">
        React.js developer at {profile.company} in Ahmedabad. With Capacitor, my
        websites become mobile apps too.
      </p>
      <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
        <a
          href="#projects"
          className="btn bg-white text-side hover:bg-white/85 lg:bg-primary lg:text-primary-foreground lg:hover:bg-primary/85"
        >
          See my projects
          <ArrowDown className="h-5 w-5" aria-hidden />
        </a>
        <a
          href={profile.resume}
          download
          className="btn border-2 border-white/60 hover:bg-white/10 lg:border-primary lg:text-primary lg:hover:bg-secondary"
        >
          Download resume
          <Download className="h-5 w-5" aria-hidden />
        </a>
      </div>
      <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/20 pt-5 lg:hidden">
        {facts.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-snug text-white/80">{label}</dt>
            <dd className="font-display text-3xl font-black">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
    <div className="mt-10 lg:mt-12">
      <ResponsiveDemo />
    </div>
  </section>
);

export default HeroSection;
