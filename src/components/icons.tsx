
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2 } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
  >
    <style>
      {`
        .fist-path {
          animation: draw-fist 1.5s ease-in-out forwards;
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
        }
        @keyframes draw-fist {
          to {
            stroke-dashoffset: 0;
          }
        }
        .protest-sign-1 { animation: float 4s ease-in-out infinite; animation-delay: 0.2s; }
        .protest-sign-2 { animation: float 4.5s ease-in-out infinite; animation-delay: 0.5s; }
        .protest-sign-3 { animation: float 5s ease-in-out infinite; animation-delay: 0.8s; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
      `}
    </style>
    <g className="protest-sign-1">
      <rect x="10" y="25" width="25" height="15" rx="2" fill="#F6DADA" />
      <text x="13" y="36" fontSize="8" fill="#333" fontWeight="bold">RESIST</text>
      <line x1="22.5" y1="40" x2="22.5" y2="55" stroke="#333" strokeWidth="2" />
    </g>
    <g className="protest-sign-2">
      <rect x="65" y="20" width="25" height="15" rx="2" fill="#C7DAF2" />
      <text x="68" y="31" fontSize="8" fill="#333" fontWeight="bold">UNITY</text>
      <line x1="77.5" y1="35" x2="77.5" y2="50" stroke="#333" strokeWidth="2" />
    </g>
     <g transform="translate(35, 40)">
      <path
        className="fist-path"
        d="M20,38 C20,38 18,22 25,22 C32,22 30,38 30,38 M15,40 C15,40 13,26 20,26 C27,26 25,40 25,40 M10,42 C10,42 8,28 15,28 C22,28 20,42 20,42 M5,45 C5,45 4,30 10,30 C16,30 15,45 15,45 M18,55 C18,55 22,42 30,42 C38,42 34,55 34,55"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="hsl(var(--foreground))"
        fill="none"
      />
    </g>
    <g className="protest-sign-3">
       <rect x="38" y="15" width="25" height="15" rx="2" fill="#FFFFFF" stroke="#333" strokeWidth="1" />
       <text x="43" y="26" fontSize="8" fill="#333" fontWeight="bold">HOPE</text>
       <line x1="50.5" y1="30" x2="50.5" y2="45" stroke="#333" strokeWidth="2" />
    </g>
  </svg>
);


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2 };
