import { skillGroups } from "@/data/portfolio";

const SkillsSection = () => (
  <section id="skills" className="section">
    <h2 className="heading">Skills</h2>
    <dl className="mt-8 divide-y border-y">
      {skillGroups.map((group) => (
        <div key={group.name} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[170px_1fr]">
          <dt className="pt-1.5 text-lg font-bold">{group.name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-lg bg-secondary px-3 py-1.5 font-medium">
                  {skill}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
    <div className="mt-8 rounded-3xl bg-side p-7 text-white md:p-9">
      <h3 className="font-display text-2xl font-extrabold md:text-3xl">
        I build with AI tools every day
      </h3>
      <p className="mt-3 max-w-[64ch] text-lg leading-relaxed">
        Claude Code is my main one, along with Cursor, Google Antigravity and
        OpenAI Codex. I use them to plan features, write and refactor code,
        track down bugs and test screens, so an idea becomes a working web and
        mobile screen much faster.
      </p>
    </div>
  </section>
);

export default SkillsSection;
