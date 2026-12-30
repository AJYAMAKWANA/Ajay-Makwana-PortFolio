import { Monitor, Smartphone } from "lucide-react";
import { reactProjects } from "@/data/portfolio";
import ProjectIcon from "./ProjectIcon";

const platformIcon = { Web: Monitor, App: Smartphone };

const ReactWork = () => (
  <section id="projects" className="section">
    <h2 className="heading">React and Capacitor projects</h2>
    <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">
      The products I work on now, and what each person can do in them.
    </p>
    <div className="mt-10 space-y-8">
      {reactProjects.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="project overflow-hidden rounded-3xl border bg-card"
        >
          <header
            className="flex flex-col gap-5 p-6 text-white sm:flex-row md:p-8"
            style={{ backgroundColor: project.color }}
          >
            <ProjectIcon
              project={project}
              className="h-16 w-16 rounded-2xl ring-2 ring-white/70"
            />
            <div>
              <h3 className="font-display text-3xl font-extrabold leading-tight">
                {project.title}
              </h3>
              <p className="font-medium">{project.kind}</p>
              <p>{project.period}</p>
              <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{project.description}</p>
            </div>
          </header>
          <dl className="divide-y px-6 md:px-8">
            {project.parts.map((part) => (
              <div key={part.name} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[170px_1fr]">
                <dt>
                  <span className="block text-lg font-bold">{part.name}</span>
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
                </dt>
                <dd className="max-w-[62ch] leading-relaxed">{part.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t bg-secondary px-6 py-4 text-secondary-foreground md:px-8">
            {project.stack.join(", ")}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default ReactWork;
