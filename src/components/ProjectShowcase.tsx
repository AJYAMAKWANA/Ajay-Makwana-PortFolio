import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projectGroups } from "@/data/portfolio";

const ProjectShowcase = () => (
  <section id="flutter" className="section">
    <h2 className="heading">Flutter apps on Google Play</h2>
    <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">
      Apps I worked on during three years of Flutter. You can install and try them
      today.
    </p>
    {projectGroups.map((group) => (
      <div key={group.name} className="mt-10">
        <h3 className="font-display text-xl font-bold">{group.name}</h3>
        <ul className="mt-4 grid items-start gap-4 sm:grid-cols-2">
          {group.projects.map((project) => (
            <li key={project.id} id={project.id} className="project rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-4">
                <img
                  src={project.icon}
                  alt=""
                  width={240}
                  height={240}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl border bg-white object-cover"
                />
                <div>
                  <h4 className="text-lg font-bold leading-tight">{project.title}</h4>
                  {project.downloads && (
                    <p className="mt-1 font-semibold text-primary">
                      {project.downloads} downloads
                    </p>
                  )}
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {project.period ?? `Released ${project.released}`}
                  </p>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
              <details className="group mt-3">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-semibold [&::-webkit-details-marker]:hidden">
                  Features
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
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
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default ProjectShowcase;
