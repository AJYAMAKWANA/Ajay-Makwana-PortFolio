import { profile } from "@/data/portfolio";

const facts = [
  { term: "Certificate", detail: profile.certification },
  { term: "Strengths", detail: profile.strengths.join(", ") },
  { term: "Languages", detail: profile.languages.join(", ") },
  { term: "Outside work", detail: profile.hobbies.join(", ") },
];

const AboutSection = () => (
  <section id="about" className="section">
    <h2 className="heading">About me</h2>
    <div className="mt-6 max-w-[66ch] space-y-4 text-lg leading-relaxed">
      <p>
        I started with Android and Flutter, so I know the mobile side well:
        native SDKs, push notifications, offline data and Play Store releases.
        Since June 2025 I work in React.js and TypeScript, and use Capacitor to
        bring the same code to phones.
      </p>
      <p>
        I care about code that stays clean and easy to maintain, and I am moving
        towards full-stack development.
      </p>
    </div>
    <h3 className="mt-10 font-display text-2xl font-bold">Education</h3>
    <ul className="mt-4 divide-y border-y">
      {profile.education.map(({ title, place, period }) => (
        <li key={title} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[170px_1fr]">
          <span className="text-muted-foreground md:pt-0.5">{period}</span>
          <div>
            <p className="font-bold">{title}</p>
            <p className="text-muted-foreground">{place}</p>
          </div>
        </li>
      ))}
    </ul>
    <h3 className="mt-10 font-display text-2xl font-bold">More about me</h3>
    <dl className="mt-4 divide-y border-y">
      {facts.map(({ term, detail }) => (
        <div key={term} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[170px_1fr]">
          <dt className="font-bold">{term}</dt>
          <dd className="text-muted-foreground">{detail}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default AboutSection;
