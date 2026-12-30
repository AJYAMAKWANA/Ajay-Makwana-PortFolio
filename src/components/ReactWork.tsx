import { useRef, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { reactProjects, type ReactProject } from "@/data/portfolio";
import ProjectIcon from "./ProjectIcon";

type Part = ReactProject["parts"][number];

const platformIcon = { Web: Monitor, App: Smartphone };

const Platforms = ({ part }: { part: Part }) => (
  <span className="mt-1 flex gap-3 text-sm text-muted-foreground">
    {part.platforms.map((platform) => {
      const Icon = platformIcon[platform];
      return (
        <span key={platform} className="flex items-center gap-1">
          <Icon className="h-4 w-4" aria-hidden />
          {platform}
        </span>
      );
    })}
  </span>
);

/** Phones: one part at a time. Every part sits in the same grid cell, so the
    card keeps its height when switching. */
const PartSwitcher = ({ project }: { project: ReactProject }) => {
  const [selected, setSelected] = useState(0);
  return (
    <div className="flex-1 p-5 md:hidden">
      <div
        className="flex rounded-xl bg-secondary p-1"
        role="group"
        aria-label={`Who uses ${project.title}`}
      >
        {project.parts.map((part, i) => (
          <button
            key={part.name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={`min-h-11 flex-1 rounded-lg px-1 text-sm font-semibold leading-tight transition-colors ${
              selected === i ? "bg-card shadow-sm" : "text-muted-foreground"
            }`}
          >
            {part.name}
          </button>
        ))}
      </div>
      <div className="mt-4 grid">
        {project.parts.map((part, i) => (
          <div
            key={part.name}
            className={`col-start-1 row-start-1 ${selected === i ? "" : "invisible"}`}
          >
            <Platforms part={part} />
            <p className="mt-2 leading-relaxed">{part.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ReactWork = () => {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const handleScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) {
      setCurrent(Math.round((el.scrollLeft / max) * (reactProjects.length - 1)));
    }
  };

  const showProject = (i: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (max * i) / (reactProjects.length - 1), behavior: "smooth" });
  };

  return (
    <section id="projects" className="section">
      <h2 className="heading">React and Capacitor projects</h2>
      <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">
        The products I work on, and what each person can do in them.
      </p>
      {/* Phones: swipe sideways. Larger screens: stacked. */}
      <div
        ref={track}
        onScroll={handleScroll}
        className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-3 md:mx-0 md:mt-10 md:block md:space-y-8 md:overflow-visible md:p-0"
      >
        {reactProjects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="project flex w-[87%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-card md:block md:w-auto"
          >
            <header
              className="flex flex-col gap-4 p-5 text-white sm:flex-row md:gap-5 md:p-8"
              style={{ backgroundColor: project.color }}
            >
              <ProjectIcon
                project={project}
                className="h-14 w-14 rounded-2xl ring-2 ring-white/70 md:h-16 md:w-16"
              />
              <div>
                <h3 className="font-display text-3xl font-extrabold leading-tight">
                  {project.title}
                </h3>
                <p className="font-medium">{project.kind}</p>
                <p>{project.period}</p>
                <p className="mt-3 max-w-[60ch] leading-relaxed md:text-lg md:leading-relaxed">
                  {project.description}
                </p>
              </div>
            </header>
            <PartSwitcher project={project} />
            <dl className="hidden divide-y px-8 md:block">
              {project.parts.map((part) => (
                <div key={part.name} className="grid grid-cols-[170px_1fr] gap-x-8 py-5">
                  <dt>
                    <span className="block text-lg font-bold">{part.name}</span>
                    <Platforms part={part} />
                  </dt>
                  <dd className="max-w-[62ch] leading-relaxed">{part.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t bg-secondary px-5 py-4 text-sm text-secondary-foreground md:px-8 md:text-base">
              {project.stack.join(", ")}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-1 flex justify-center md:hidden">
        {reactProjects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            aria-label={`Show ${project.title}`}
            aria-current={current === i ? "true" : undefined}
            onClick={() => showProject(i)}
            className="grid h-11 w-11 place-items-center"
          >
            <span
              className={`h-2.5 rounded-full transition-all ${
                current === i ? "w-7 bg-primary" : "w-2.5 bg-primary/30"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ReactWork;
