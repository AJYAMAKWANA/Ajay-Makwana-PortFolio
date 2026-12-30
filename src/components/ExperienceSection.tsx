import { experience } from "@/data/portfolio";

const ExperienceSection = () => (
  <section id="experience" className="section">
    <h2 className="heading">Experience</h2>
    <ol className="ml-2 mt-9 space-y-10 border-l-2 border-primary/40 pl-7 md:pl-10">
      {experience.map((job, i) => (
        <li key={job.role} className="relative">
          <span
            aria-hidden
            className={`absolute -left-[38px] top-1.5 h-5 w-5 rounded-full border-4 border-primary md:-left-[50px] ${
              i === 0 ? "bg-primary" : "bg-background"
            }`}
          />
          <h3 className="font-display text-2xl font-bold leading-tight">{job.role}</h3>
          <p className="mt-1 text-muted-foreground">
            <span className="font-semibold text-foreground">{job.company}</span>, {job.period}
          </p>
          <ul className="mt-3 max-w-[66ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-primary">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </section>
);

export default ExperienceSection;
