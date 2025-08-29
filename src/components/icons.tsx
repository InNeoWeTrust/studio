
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
          .fist-path {
            stroke: hsl(var(--foreground));
            stroke-width: 2;
            fill: none;
            stroke-linecap: round;
            stroke-linejoin: round;
            animation: draw-fist 1.5s ease-in-out forwards;
            stroke-dasharray: 500;
            stroke-dashoffset: 500;
          }
          @keyframes draw-fist {
            to {
              stroke-dashoffset: 0;
            }
          }
          .protest-sign {
            font-size: 9px;
            font-weight: bold;
            fill: hsl(var(--foreground));
            text-anchor: middle;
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
      
      {/* Raised Fist */}
      <g transform="translate(10, 10) scale(0.8)">
        <path
          className="fist-path"
          d="M55.5,43.5c0,0-2.2-12.8,0-15c2.2-2.2,5.8-3,8-2c2.2,1,3,4.2,2,6.2c-1,2-4.8,4.8-4.8,4.8s-1.2-10.8,0-12s3-2.2,5-2s3.2,3.2,2.2,5s-3.8,4-3.8,4s-0.5-9,0-10s2-2.2,4-2s3.5,2.5,2.5,4s-3.2,4.2-3.2,4.2s0.8-7.2,1.8-8s2.2-1.5,3.8-1s2.2,2.2,1.5,3.2s-2.8,4.2-2.8,4.2V16.8c0,0,3.2-9.2,10-8s8.2,7.2,8.2,14.2s-2,14-2,14s-0.8,5.2,2,8s5.2,4,2,8s-10,1-13,0s-10.2-10-10.2-10s-4.8-1-6.8-1s-8,1-8,1s-2.2,6-2.2,11s3.2,9,0,12s-8.5,2-11.5,0s-5-6-5-6s-0.2-19.8-0.2-22.8s0.5-6,3.5-8s6-2,6-2s4.8,0,6.8,1.8c2,1.8,5,8.2,5,13.2s-2.2,13-2.2,13"
        />
      </g>
      
      {/* Protest Signs */}
      <g className="protest-sign-1" transform="translate(15, 80)">
        <rect x="0" y="0" width="28" height="15" rx="2" fill="hsl(var(--primary))" />
        <text x="14" y="11" className="protest-sign">VOZ</text>
      </g>
      <g className="protest-sign-2" transform="translate(50, 75)">
        <rect x="0" y="0" width="35" height="15" rx="2" fill="hsl(var(--secondary))" />
        <text x="17.5" y="11" className="protest-sign">UNIDA</text>
      </g>
       <g className="protest-sign-3" transform="translate(25, 60)">
        <rect x="0" y="0" width="30" height="15" rx="2" fill="#F6DADA" />
        <text x="15" y="11" className="protest-sign">HOPE</text>
      </g>
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2 };
