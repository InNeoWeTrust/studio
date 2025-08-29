
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2 } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="sans-serif"
    >
      <style>
        {`
          .figure { animation: float 6s ease-in-out infinite; }
          .figure-1 { animation-delay: 0s; }
          .figure-2 { animation-delay: 0.5s; }
          .figure-3 { animation-delay: 1s; }
          .figure-4 { animation-delay: 1.5s; }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-2px); }
          }
          .sign-text {
            font-size: 8px;
            font-weight: bold;
            fill: hsl(var(--sidebar-primary-foreground));
            text-anchor: middle;
          }
        `}
      </style>
      
      <g transform="translate(0, 10)">
        {/* Person 4 (Back) */}
        <g className="figure figure-4" transform="translate(70, 25)">
          <circle cx="15" cy="15" r="8" fill="hsl(var(--secondary))" opacity="0.7"/>
          <path d="M 5,30 A 15,15 0 0,1 25,30 Z" fill="hsl(var(--secondary))" opacity="0.7"/>
           <rect x="7" y="40" width="16" height="25" rx="2" fill="hsl(var(--primary))" />
           <text x="15" y="55" className="sign-text">SAFE</text>
        </g>
        
        {/* Person 3 (Middle) */}
        <g className="figure figure-3" transform="translate(10, 20)">
           <circle cx="15" cy="15" r="10" fill="hsl(var(--primary))" />
           <path d="M 0,35 A 20,20 0 0,1 30,35 Z" fill="hsl(var(--primary))"/>
           <rect x="5" y="45" width="20" height="30" rx="2" fill="hsl(var(--secondary))" />
           <text x="15" y="65" className="sign-text">UNIDA</text>
        </g>

        {/* Person 2 (Front) */}
         <g className="figure figure-2" transform="translate(45, 15)">
          <circle cx="20" cy="20" r="12" fill="hsl(var(--accent))" />
          <path d="M 5,45 A 25,25 0 0,1 35,45 Z" fill="hsl(var(--accent))"/>
          <rect x="10" y="55" width="20" height="30" rx="2" fill="hsl(var(--primary))" />
          <text x="20" y="75" className="sign-text">VOZ</text>
        </g>

        {/* Person 1 (Far back) */}
        <g className="figure figure-1" transform="translate(-5, 30)">
          <circle cx="10" cy="10" r="7" fill="hsl(var(--muted))" opacity="0.6"/>
          <path d="M 0,25 A 12,12 0 0,1 20,25 Z" fill="hsl(var(--muted))" opacity="0.6"/>
        </g>
      </g>
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2 };
