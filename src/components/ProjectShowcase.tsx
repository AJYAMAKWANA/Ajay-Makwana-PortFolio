import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projectGroups, type Project } from "@/data/portfolio";

/** Phones: a compact row that opens on tap. Larger screens: a full card. */
const AppCard = ({ project }: { project: Project }) => {
  const [open, setOpen] = useState(false);

  // Open the row when a link elsewhere on the page points to it
  useEffect(() => {
    const openIfTarget = () => {
      if (location.hash === `#${project.id}`) setOpen(true);
    };
    openIfTarget();
    addEventListener("hashchange", openIfTarget);
    return () => removeEventListener("hashchange", openIfTarget);
  }, [project.id]);

  return (
    <li
      id={project.id}
      className="project relative rounded-2xl border bg-card p-3.5 sm:p-5"
    >
      <div className="relative flex items-center gap-4">
        <img
          src={project.icon}
          alt=""
          width={240}
          height={240}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-[0.9rem] border bg-white object-cover sm:h-16 sm:w-16 sm:rounded-2xl"
        />
        <div className="min-w-0 flex-1">
          <h4 className="font-bold leading-tight sm:text-lg sm:leading-tight">{project.title}</h4>
          {project.downloads && (
            <p className="mt-0.5 font-semibold text-primary sm:mt-1">
              {project.downloads} downloads
            </p>
          )}
          <p className="mt-0.5 text-sm text-muted-foreground">
            {project.period ?? `Released ${project.released}`}
          </p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 transition-transform sm:hidden ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
        {/* Covers the whole row, so all of it can be tapped */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${project.id}-details`}
          aria-label={`Details of ${project.title}`}
          onClick={() => setOpen((value) => !value)}
          className="absolute -inset-3.5 rounded-2xl sm:hidden"
        />
      </div>
      <div id={`${project.id}-details`} className={`${open ? "" : "hidden"} sm:block`}>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
        <details className="group mt-2 sm:mt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-semibold [&::-webkit-details-marker]:hidden">
            Features
            <ChevronDown
              className="h-5 w-5 transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <ul className="list-disc space-y-1 pb-3 pl-5 marker:text-primary">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on Google Play`}
          className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline"
        >
          View on Google Play
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </li>
  );
};

const ProjectShowcase = () => (
  <section id="flutter" className="section">
    <h2 className="heading">Flutter apps on Google Play</h2>
    <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">
      Apps I worked on during three years of Flutter. You can install and try them
      today.
    </p>
    {projectGroups.map((group) => (
      <div key={group.name} className="mt-7 sm:mt-10">
        <h3 className="font-display text-xl font-bold">{group.name}</h3>
        <ul className="mt-3 grid items-start gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-4">
          {group.projects.map((project) => (
            <AppCard key={project.id} project={project} />
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default ProjectShowcase;
