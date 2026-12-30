import { useEffect, useState } from "react";
import {
  Atom,
  Briefcase,
  Home as HomeIcon,
  Mail,
  Moon,
  Smartphone,
  Sun,
  User,
  Wrench,
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { profile } from "@/data/portfolio";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import ExperienceSection from "./ExperienceSection";
import HeroSection from "./HeroSection";
import Photo from "./Photo";
import ProjectShowcase from "./ProjectShowcase";
import ReactWork from "./ReactWork";
import SkillsSection from "./SkillsSection";
import SocialLinks from "./SocialLinks";
import WhatsAppIcon from "./WhatsAppIcon";

// tab: also shown in the bottom bar on phones, where only five fit
const navItems = [
  { id: "home", label: "Home", icon: HomeIcon, tab: true },
  { id: "projects", label: "Projects", icon: Atom, tab: true },
  { id: "flutter", label: "Flutter apps", icon: Smartphone, tab: true },
  { id: "skills", label: "Skills", icon: Wrench, tab: false },
  { id: "experience", label: "Experience", icon: Briefcase, tab: true },
  { id: "about", label: "About", icon: User, tab: false },
  { id: "contact", label: "Contact", icon: Mail, tab: true },
];

const useActiveSection = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return active;
};

const Home = () => {
  const active = useActiveSection();
  // On phones the first screen shows a large photo and name, so the top bar
  // only repeats them after scrolling past
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 150);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  // index.html sets the class before first paint, from the saved choice or the system
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit
    }
    setDark(next);
  };

  const themeLabel = dark ? "Use light theme" : "Use dark theme";
  const ThemeIcon = dark ? Sun : Moon;

  return (
    <div className="lg:pl-[280px]">
      {/* Desktop: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-[280px] flex-col overflow-y-auto bg-side p-6 text-white lg:flex">
        <Photo className="h-28 w-28 rounded-3xl" />
        <p className="mt-4 font-display text-2xl font-extrabold leading-tight">{profile.name}</p>
        <p className="mt-1 text-sm text-white/80">{profile.role}</p>
        <nav className="my-5" aria-label="Main">
          <ul>
            {navItems.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium transition-colors ${
                    active === id ? "bg-white/15 text-coral" : "hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full bg-[#25d366] text-side hover:bg-[#1fbd5a]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp me
          </a>
          <div className="mt-4 flex justify-between">
            <SocialLinks className="!gap-0" linkClass="hover:bg-white/10" />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="grid h-11 w-11 place-items-center rounded-xl hover:bg-white/10"
            >
              <ThemeIcon className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </aside>

      {/* Phone and tablet: app-style top bar and bottom tabs */}
      <header className={`sticky top-0 z-40 flex h-16 items-center gap-3 px-4 text-white lg:hidden ${
          scrolled ? "bg-side" : ""
        }`}>
        <div
          aria-hidden={!scrolled}
          className={`mr-auto flex items-center gap-3 transition-opacity duration-300 ${
            scrolled ? "" : "opacity-0"
          }`}
        >
          <Photo className="h-10 w-10 rounded-xl" />
          <p className="font-display text-lg font-extrabold">{profile.name}</p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          className="grid h-11 w-11 place-items-center rounded-xl"
        >
          <ThemeIcon className="h-5 w-5" aria-hidden />
        </button>
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid h-11 w-11 place-items-center rounded-xl bg-[#25d366] text-side"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </header>
      <nav
        aria-label="Main"
        className="tab-bar fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-lg rounded-[1.6rem] bg-side p-1.5 text-white shadow-[0_12px_32px_-8px_rgba(5,25,20,0.6)] ring-1 ring-white/10 lg:hidden"
      >
        <ul className="flex">
          {navItems
            .filter((item) => item.tab)
            .map(({ id, label, icon: Icon }) => (
              <li key={id} className="flex-1">
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex h-14 flex-col items-center justify-center gap-1 rounded-[1.2rem] text-xs font-medium transition-colors ${
                    active === id ? "bg-white/15 text-coral" : "text-white/85"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  {label.replace(" apps", "")}
                </a>
              </li>
            ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-[960px] px-5 md:px-10">
        <main>
          <HeroSection />
          <ReactWork />
          <ProjectShowcase />
          <SkillsSection />
          <ExperienceSection />
          <AboutSection />
          <ContactSection />
        </main>
        <footer className="border-t pb-28 pt-6 text-muted-foreground lg:pb-8">
          &copy; {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
      <Toaster />
    </div>
  );
};

export default Home;
