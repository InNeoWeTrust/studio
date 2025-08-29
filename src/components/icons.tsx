
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, MapPin } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="sans-serif"
    >
      <style>
        {`
          .figure { animation: float 5s ease-in-out infinite; }
          .figure-1 { animation-delay: 0s; }
          .figure-2 { animation-delay: 0.3s; }
          .figure-3 { animation-delay: 0.6s; }
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-3px) rotate(2deg); }
          }
          .sign-text {
            font-size: 8px;
            font-weight: bold;
            fill: hsl(var(--sidebar-primary-foreground));
            text-anchor: middle;
          }
        `}
      </style>
      
      <g transform="translate(5, 10)">
        
        {/* Woman 1 (Left) */}
        <g className="figure figure-1" transform="translate(0, 5)">
          <circle cx="15" cy="15" r="10" fill="hsl(var(--primary))" />
          <path d="M 0,30 A 18,18 0 0,1 30,30 Z" fill="hsl(var(--primary))"/>
          <rect x="5" y="40" width="20" height="25" rx="3" fill="hsl(var(--secondary))" />
          <text x="15" y="58" className="sign-text">VOZ</text>
        </g>

        {/* Woman 2 (Center) */}
        <g className="figure figure-2" transform="translate(30, 0)">
          <circle cx="20" cy="20" r="12" fill="hsl(var(--accent))" />
          <path d="M 5,40 A 25,25 0 0,1 35,40 Z" fill="hsl(var(--accent))"/>
          <rect x="10" y="50" width="20" height="30" rx="3" fill="hsl(var(--primary))" />
          <text x="20" y="70" className="sign-text">UNIDA</text>
        </g>
        
        {/* Woman 3 (Right) */}
        <g className="figure figure-3" transform="translate(60, 8)">
          <circle cx="15" cy="15" r="9" fill="hsl(var(--secondary))" />
          <path d="M 2,30 A 16,16 0 0,1 28,30 Z" fill="hsl(var(--secondary))"/>
          <rect x="7" y="40" width="16" height="25" rx="3" fill="hsl(var(--accent))" />
          <text x="15" y="58" className="sign-text">HOPE</text>
        </g>

      </g>
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, Megaphone, MapPin };
