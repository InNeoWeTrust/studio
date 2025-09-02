
import type { SVGProps } from "react";
import { Megaphone, Users, Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, MapPin, Home, Utensils, Stethoscope, Lightbulb, Baby, BookOpen, Banknote, Scale, BrainCircuit, Bot, Code, LifeBuoy, Wrench, Handshake, Target, Gamepad } from "lucide-react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vozGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: 'hsl(var(--accent))', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      <path 
        d="M20 80 L50 20 L80 80 L65 80 L50 50 L35 80 Z" 
        stroke="url(#vozGradient)" 
        strokeWidth="10" 
        fill="transparent"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="50" cy="20" r="10" fill="hsl(var(--accent))" />
    </svg>
  );


export const OfficialIcon = Megaphone;
export const CommunityIcon = Users;
export { Radio, CircleUserRound, Shield, Newspaper, Video, Share2, MessageCircle, ShieldCheck, CalendarPlus, HeartHandshake, Sparkles, CloudSun, GraduationCap, Megaphone, MapPin, Home, Utensils, Stethoscope, Lightbulb, Baby, BookOpen, Banknote, Scale, BrainCircuit, Bot, Code, LifeBuoy, Wrench, Handshake, Target, Gamepad };
