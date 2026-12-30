import { BedDouble, Map, Users } from "lucide-react";
import type { ReactProject } from "@/data/portfolio";

const icons = { people: Users, hotel: BedDouble, tour: Map };

/** App-icon tile for the React projects */
const ProjectIcon = ({
  project,
  className,
}: {
  project: ReactProject;
  className: string;
}) => {
  const Icon = icons[project.icon];
  return (
    <span
      className={`grid shrink-0 place-items-center text-white ${className}`}
      style={{ backgroundColor: project.color }}
      aria-hidden
    >
      <Icon className="h-1/2 w-1/2" />
    </span>
  );
};

export default ProjectIcon;
