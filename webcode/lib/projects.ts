import type { StaticImageData } from "next/image";
import seismic from "@/images/SeismicImage01.jpeg";
import asl from "@/images/asl-translator-image.png";
import travel from "@/images/travel-agent.png";
import minihabits from "@/images/minihabits-logo.png";
import salvo from "@/images/salvo-gameplay.jpg";

export type Project = {
  id: string;
  name: string;
  blurb: string;
  description: string;
  tags: string[];
  year: string;
  links: { label: string; href: string }[];
  image?: { src: StaticImageData; alt: string; fit?: "contain"; position?: string };
  video?: { src: string; title: string };
};

export const projects: Project[] = [
  {
    id: "salvo",
    name: "Salvo",
    blurb: "A first-person multiplayer shooter that runs in your browser.",
    description:
      "A vibe-coded shooter with eight guns, free-for-all and team deathmatch, and bots that fill empty places. A server decides everything that counts, and the map, guns, textures and sounds are all made in code. Play with a keyboard and mouse.",
    tags: ["TypeScript", "WebGL2", "Multiplayer", "Cloudflare", "Vibe coded"],
    year: "2026",
    links: [
      { label: "Play Salvo", href: "https://salvo.minhazur-rakin101.workers.dev" },
      { label: "GitHub", href: "https://github.com/MinhazCodes-R/salvo" },
    ],
    image: { src: salvo, alt: "Salvo gameplay, aiming down a gun sight" },
  },
  {
    id: "asltranslator",
    name: "ASL Translator",
    blurb: "Real-time American Sign Language to English letter translation.",
    description:
      "A web tool that captures live camera input and translates ASL hand signals into the matching English letter using a trained classification model.",
    tags: ["Computer vision", "Python", "MediaPipe", "Web"],
    year: "2024",
    links: [
      { label: "GitHub", href: "https://github.com/MinhazCodes-R/SignDetector" },
      { label: "Demo on LinkedIn", href: "https://www.linkedin.com/posts/minhazur-rakin_wow-this-post-was-long-overdue-had-activity-7336959400865079296-DX0D" },
    ],
    image: { src: asl, alt: "ASL Translator interface" },
  },
  {
    id: "siesmicdetector",
    name: "Seismic Detector",
    blurb: "Detecting moonquakes from 100GB+ of NASA lunar data.",
    description:
      "Built at NASA Space Apps with Bacem. We used large-scale data analysis to build an algorithm that detects seismic activity in over 100GB of lunar mission data.",
    tags: ["Data analysis", "Python", "Signal processing", "NASA Space Apps"],
    year: "2024",
    links: [{ label: "Project site", href: "https://bitsnotbytesnasa2024.netlify.app/" }],
    image: { src: seismic, alt: "The NASA Space Apps seismic detector team", position: "object-[50%_35%]" },
  },
  {
    id: "travelassistant",
    name: "Travel Planning Assistant",
    blurb: "An AI agent that plans your next vacation.",
    description:
      "Built at a hackathon. It takes messages, budgets and locations and suggests attractions and itineraries through a chat interface.",
    tags: ["AI agent", "LLM", "Hackathon"],
    year: "2024",
    links: [],
    image: { src: travel, alt: "Travel planning assistant interface" },
  },
  {
    id: "rubiksolver",
    name: "Rubik's Cube Solver",
    blurb: "Hardware and software that solve a Rubik's cube end to end.",
    description:
      "A Python Tkinter app takes the cube's colour state, then a motor assembly takes over and physically solves it.",
    tags: ["Hardware", "Python", "Tkinter", "Robotics"],
    year: "2023",
    links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=9DItpDXlWFA" }],
    video: { src: "https://www.youtube.com/embed/9DItpDXlWFA", title: "Rubik's Cube Solver demo" },
  },
];

export const startups: Project[] = [
  {
    id: "minihabits",
    name: "miniHabits",
    blurb: "A minimalist habit tracker that respects your time and attention.",
    description:
      "The web app is live: track daily habits, log completions, see streaks on a calendar and review your consistency over time. A native SwiftUI iOS app is in development on the same Supabase schema and auth. Built solo, end to end.",
    tags: ["Next.js", "SwiftUI", "Supabase", "Postgres", "Vercel"],
    year: "2026",
    links: [
      { label: "Open the web app", href: "https://habit-tracking-beige.vercel.app/" },
      { label: "GitHub", href: "https://github.com/MinhazCodes-R/HabitTracking-IOS-" },
    ],
    image: { src: minihabits, alt: "miniHabits logo", fit: "contain" },
  },
];
