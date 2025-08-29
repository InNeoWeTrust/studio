
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2 } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 120 100"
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
            font-size: 5px;
            font-weight: bold;
            fill: hsl(var(--foreground));
            text-anchor: middle;
          }
          .skin-1 { fill: #8D5524; } /* Black Man */
          .skin-2 { fill: #C68642; } /* Mexican Female */
          .skin-3 { fill: #F1C27D; } /* Asian Woman */
          .skin-4 { fill: #A05E2C; } /* Indian Male */
          .hair { fill: #1C1C1C; }
        `}
      </style>

      {/*-- Person 1: Black Man --*/}
      <g className="figure figure-1" transform="translate(5, 20)">
        <circle cx="10" cy="15" r="8" className="skin-1" />
        <rect x="7" y="5" width="6" height="5" rx="1" className="hair" /> {/* Hair */}
        <rect x="2" y="23" width="16" height="25" rx="4" fill="#5A9BD5" /> {/* Torso */}
        <rect x="-2" y="48" width="24" height="15" rx="2" fill="hsl(var(--primary))" />
        <text x="10" y="58" className="sign-text">VOZ</text>
      </g>

      {/*-- Person 2: Mexican Female --*/}
      <g className="figure figure-2" transform="translate(30, 20)">
        <circle cx="15" cy="15" r="8" className="skin-2" />
        <path d="M7,12 Q15,5 23,12 L20,20 L10,20 Z" className="hair" /> {/* Hair */}
        <rect x="7" y="23" width="16" height="25" rx="4" fill="#ED7D31" /> {/* Torso */}
        <rect x="3" y="48" width="24" height="15" rx="2" fill="hsl(var(--secondary))" />
        <text x="15" y="58" className="sign-text">UNIDA</text>
      </g>

      {/*-- Person 3: Asian Woman --*/}
      <g className="figure figure-3" transform="translate(60, 20)">
        <circle cx="15" cy="15" r="8" className="skin-3" />
        <path d="M7,8 h16 v10 h-16 z" className="hair" /> {/* Hair */}
        <rect x="7" y="23" width="16" height="25" rx="4" fill="#FFC000" /> {/* Torso */}
        <rect x="3" y="48" width="24" height="15" rx="2" fill="#C7DAF2" />
        <text x="15" y="58" className="sign-text">HOPE</text>
      </g>

      {/*-- Person 4: Indian Male --*/}
      <g className="figure figure-4" transform="translate(90, 20)">
        <circle cx="15" cy="15" r="8" className="skin-4" />
        <rect x="10" y="7" width="10" height="5" rx="1" className="hair" /> {/* Hair */}
        <rect x="7" y="23" width="16" height="25" rx="4" fill="#70AD47" /> {/* Torso */}
        <rect x="3" y="48" width="24" height="15" rx="2" fill="#F6DADA" />
        <text x="15" y="58" className="sign-text">SAFE</text>
      </g>
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2 };
