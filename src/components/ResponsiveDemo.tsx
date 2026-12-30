import { useEffect, useRef, useState } from "react";
import { Atom, Monitor, Smartphone } from "lucide-react";
import { allProjects, reactProjects } from "@/data/portfolio";
import ProjectIcon from "./ProjectIcon";

type View = "web" | "app";
type Tab = "react" | "flutter";

const tabs: { id: Tab; label: string; icon: typeof Atom }[] = [
  { id: "react", label: "React", icon: Atom },
  { id: "flutter", label: "Flutter", icon: Smartphone },
];

const items = {
  react: reactProjects.map((project) => ({
    id: project.id,
    title: project.title,
    detail: project.kind,
    icon: <ProjectIcon project={project} className="h-12 w-12 rounded-xl" />,
  })),
  flutter: allProjects.map((project) => ({
    id: project.id,
    title: project.label,
    detail: "On Google Play",
    icon: (
      <img
        src={project.icon}
        alt=""
        width={240}
        height={240}
        className="h-12 w-12 shrink-0 rounded-xl bg-white object-cover"
      />
    ),
  })),
};

/** One small project browser, shown as a website or as a phone app. */
const ResponsiveDemo = () => {
  // Phones start on the app view: a desktop window is tiny there
  const [view, setView] = useState<View>(() =>
    matchMedia("(max-width: 639px)").matches ? "app" : "web",
  );
  const [tab, setTab] = useState<Tab>("react");
  const touched = useRef(false);

  // Turn into a phone once by itself, so visitors notice the switch
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      if (!touched.current) setView("app");
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const isWeb = view === "web";

  const tabButtons = tabs.map(({ id, label, icon: Icon }) => (
    <button
      key={id}
      type="button"
      aria-pressed={tab === id}
      onClick={() => {
        touched.current = true;
        setTab(id);
      }}
      className={`flex items-center gap-2 rounded-xl px-3 font-semibold transition-colors ${
        isWeb ? "min-h-11 w-full" : "min-h-12 flex-1 flex-col justify-center !gap-0.5 text-xs"
      } ${tab === id ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
    >
      <Icon className="h-5 w-5" aria-hidden />
      {label}
    </button>
  ));

  return (
    <div onPointerDown={() => (touched.current = true)}>
      <div
        className="mx-auto flex w-fit rounded-2xl bg-secondary p-1"
        role="group"
        aria-label="Show the same project list as"
      >
        {(
          [
            ["web", "Website", Monitor],
            ["app", "Mobile app", Smartphone],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => {
              touched.current = true;
              setView(id);
            }}
            className={`flex min-h-11 items-center gap-2 rounded-xl px-4 font-semibold transition-colors ${
              view === id ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-start sm:min-h-[540px]">
        <div
          data-view={view}
          className="demo mx-auto overflow-hidden border-[6px] border-side bg-card shadow-[0_24px_50px_-24px_rgba(11,43,36,0.55)] dark:border-[#2b5247]"
        >
          <div key={view} className={`demo-content flex h-full ${isWeb ? "" : "flex-col"}`}>
            {isWeb && (
              <div className="w-44 shrink-0 space-y-1 border-r bg-background p-4">
                <p className="mb-4 font-display text-lg font-extrabold">Projects</p>
                {tabButtons}
              </div>
            )}
            {!isWeb && (
              <p className="px-5 pb-2 pt-6 font-display text-2xl font-extrabold">Projects</p>
            )}
            <ul
              key={tab}
              className={`min-h-0 flex-1 overflow-y-auto ${
                isWeb
                  ? "grid auto-rows-min grid-cols-2 gap-3 p-5 xl:grid-cols-3"
                  : "space-y-1 px-3 pb-3"
              }`}
            >
              {items[tab].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`flex h-full rounded-xl transition-colors hover:bg-secondary ${
                      isWeb ? "flex-col gap-3 border p-4" : "items-center gap-3 p-2"
                    }`}
                  >
                    {item.icon}
                    <span>
                      <span className="block font-bold leading-tight">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {!isWeb && <div className="flex gap-2 border-t p-3 pb-5">{tabButtons}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveDemo;
