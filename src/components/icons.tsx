import type { SVGProps } from "react";
import { Megaphone, Users } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.1 2.15a3 3 0 0 1 3.8 0" fill="hsl(var(--primary))" />
    <path d="M4.22 4.22a3 3 0 0 1 0 4.24" fill="hsl(var(--accent))" opacity="0.6" />
    <path d="M15.54 15.54a3 3 0 0 1 0 4.24" fill="hsl(var(--accent))" opacity="0.6" />
    <path d="M2.15 13.9a3 3 0 0 1 0-3.8" fill="hsl(var(--primary))" />
    <path d="M21.85 10.1a3 3 0 0 1 0 3.8" fill="hsl(var(--primary))" />
    <path d="M19.78 19.78a3 3 0 0 1-4.24 0" fill="hsl(var(--accent))" opacity="0.6" />
    <path d="M8.46 8.46a3 3 0 0 1 4.24 0" fill="hsl(var(--accent))" opacity="0.6" />
    <path d="M2.15 10.1a3 3 0 0 1 4.24 0" fill="hsl(var(--accent))" opacity="0.6" />
  </svg>
);

export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
