import { profile } from "@/data/portfolio";

const facts = [
  {
    term: "Education",
    detail: `${profile.education.degree}, ${profile.education.college}, ${profile.education.university} (${profile.education.period})`,
  },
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
    <dl className="mt-8 divide-y border-y">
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
