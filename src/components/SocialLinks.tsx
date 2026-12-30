import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { links } from "@/data/portfolio";

const socials = [
  { label: "LinkedIn", href: links.linkedin, icon: Linkedin },
  { label: "GitHub", href: links.github, icon: Github },
  { label: "X (Twitter)", href: links.twitter, icon: Twitter },
  { label: "Instagram", href: links.instagram, icon: Instagram },
];

const SocialLinks = ({
  className = "",
  linkClass,
}: {
  className?: string;
  linkClass: string;
}) => (
  <ul className={`flex gap-2 ${className}`}>
    {socials.map(({ label, href, icon: Icon }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`grid h-11 w-11 place-items-center rounded-xl transition-colors ${linkClass}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
