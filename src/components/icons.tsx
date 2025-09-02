
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, MapPin, Home, Utensils, Stethoscope, Lightbulb, Baby, BookOpen, Banknote, Scale, BrainCircuit, Bot, Code, LifeBuoy, Wrench, Handshake, Target, Gamepad } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 228 64"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="personGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{stopColor: '#00A9C3'}} />
          <stop offset="100%" style={{stopColor: '#4C8A4D'}} />
        </linearGradient>
      </defs>
      <g fill="none" fillRule="evenodd">
        <g>
          {/* Person Icon */}
          <path
            d="M33.82 2.18C38.88-2.08 45.9.8 47.95 5.83c.9 2.22.92 4.7-.03 6.94-2.8 6.6-10.33 10.3-17.9 8.87-7.58-1.43-13.4-7.5-13.43-15.02C6.56 8.3 11.08 3.02 17.06 1.7c4.1-.9 8.37.2 11.93 2.2l-1.32 1.34c-2.9-1.68-6.3-2.2-9.6-1.5-4.8 1-8.5 5.3-8.53 10.1-.03 6.07 4.93 11.23 11.02 12.44 6.1 1.2 12.3-1.87 14.58-7.23 1.6-3.8 1.5-8.08-1.13-11.5-2.8-3.6-7.3-4.8-11.4-3.3l.75-1.74z"
            transform="translate(0 2.84)"
            fill="url(#personGradient)"
          />
          <path
            d="M33.82 2.18C38.88-2.08 45.9.8 47.95 5.83c.9 2.22.92 4.7-.03 6.94-2.8 6.6-10.33 10.3-17.9 8.87-7.58-1.43-13.4-7.5-13.43-15.02C6.56 8.3 11.08 3.02 17.06 1.7c4.1-.9 8.37.2 11.93 2.2l-1.32 1.34c-2.9-1.68-6.3-2.2-9.6-1.5-4.8 1-8.5 5.3-8.53 10.1-.03 6.07 4.93 11.23 11.02 12.44 6.1 1.2 12.3-1.87 14.58-7.23 1.6-3.8 1.5-8.08-1.13-11.5-2.8-3.6-7.3-4.8-11.4-3.3l.75-1.74z"
            transform="translate(0 2.84)"
            fill="#3F8F4B"
            fillOpacity=".75"
          />
          <path
            d="M3.73 48.24c13.7-4.25 27.4-8.5 41.1-12.75 3.32-1.03 6.64-2.06 9.95-3.1.2-.06.4-.12.6-.18 2.8-1.9 5.8-3.2 9.1-3.2 8.3 0 14.6 6.3 14.6 14.8 0 7-4.4 12.8-11.2 14.4-6.4 1.5-12.8-1.5-15.8-6.9-.8-1.4-1.2-3-1.2-4.6 0-1.2.3-2.4.8-3.6.5-1.2 1.3-2.3 2.3-3.2 2.1-1.8 5-2.3 7.7-1.5 1.5.5 2.8 1.5 3.8 2.8.9 1.3 1.4 2.8 1.4 4.4 0 3.7-2.2 6.9-5.5 8.1-3.3 1.2-6.9-.2-9-2.9-.8-1-1.3-2.2-1.6-3.5H39.5c-3.1 7.2-10.1 11.9-18.1 11.9-10.9 0-19.8-8.9-19.8-19.8s8.9-19.8 19.8-19.8c3.2 0 6.3.8 9.1 2.3l-1.4-1.2C27.1 36.74 15.4 41.44 3.73 45.44l0 .23c0 .8.65 1.45 1.45 1.45s1.45-.65 1.45-1.45v-.43z"
            fill="#F3B33D"
          />
          <circle cx="27" cy="11" r="11" fill="#00A9C3" />
        </g>
        {/* Voz Text */}
        <g transform="translate(76)" fill="#004A8D">
          <path d="M22.56 61.44L0 2.56h16.32l13.68 37.92L43.92 2.56H60L37.44 61.44z" />
          <path d="M102.2 32c0-17.6-13.2-32-30.8-32S40.6 14.4 40.6 32c0 17.6 13.2 32 30.8 32s30.8-14.4 30.8-32zm-45.6 0c0-8.96 6.16-16 14.8-16s14.8 7.04 14.8 16-6.16 16-14.8 16-14.8-7.04-14.8-16z" />
          <path d="M112.56 61.44V2.56h40.32v12.8H128.8v10.56h21.12v12.8H128.8v10.08h24.96v12.64z" />
        </g>
      </g>
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, Megaphone, MapPin, Home, Utensils, Stethoscope, Lightbulb, Baby, BookOpen, Banknote, Scale, BrainCircuit, Bot, Code, LifeBuoy, Wrench, Handshake, Target, Gamepad };


    