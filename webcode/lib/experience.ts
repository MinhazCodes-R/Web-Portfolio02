import type { StaticImageData } from "next/image";
import ieee01 from "@/images/IEEEscreen01.png";
import ieee02 from "@/images/IEEEscreen02.png";
import bjic01 from "@/images/BJIC_overview.png";
import bjic02 from "@/images/BJIC_overview02.png";
import bjic03 from "@/images/BJIC_overview03.png";
import bjic04 from "@/images/BJIC_payment.png";
import ericsson from "@/images/ericsson-logo.jpeg";
import pointclickcare from "@/images/pointclickcare-logo.jpg";
import scotiabank from "@/images/scotiabank-logo.png";

export type Role = {
  role: string;
  company: string;
  location?: string;
  dates: string;
  logo?: StaticImageData;
  summary: string;
  highlights: string[];
  stack: string[];
  shots?: { src: StaticImageData; alt: string }[];
};

export const roles: Role[] = [
  {
    role: "Software Engineering Intern",
    company: "Scotiabank",
    dates: "Sep 2026 – Dec 2026",
    logo: scotiabank,
    summary: "Implementing a more efficient, AI-driven solution for Salesforce.",
    highlights: [],
    stack: ["Salesforce"],
  },
  {
    role: "Software Engineering Intern, Clinical Platform",
    company: "PointClickCare",
    location: "Mississauga, Ontario",
    dates: "May 2026 – Aug 2026",
    logo: pointclickcare,
    summary: "Shipped features to production on a clinical platform serving 2M+ patients across 27K+ care facilities.",
    highlights: [
      "Shipped the Durable Medical Equipment section of the resident discharge workflow end to end, with a React 18 and TypeScript micro-frontend and Java / Spring Boot APIs.",
      "Moved the team's repository out of a clinical monolith, rebuilding CI from Jenkins to GitHub Actions and porting end-to-end tests from Cypress to parallel Playwright. CI time fell 87%, from 40 minutes to 5.",
    ],
    stack: ["Java", "Spring Boot", "React", "TypeScript", "GitHub Actions", "Playwright"],
  },
  {
    role: "Software Engineering Intern, AI/ML Systems",
    company: "Ericsson",
    location: "Ottawa, Ontario",
    dates: "Jan 2026 – Apr 2026",
    logo: ericsson,
    summary: "Made a telecom KPI pipeline 75% faster and gave it a real test suite.",
    highlights: [
      "Built a dual-engine (Python hashlib / R digest) caching layer that removes duplicate S3 parquet reads, cutting run time from 8 minutes to 2 across 50+ operators.",
      "Built an integration test suite with pytest, WireMock and AWS LocalStack, raising code coverage from 12% to 64%.",
      "Built a PySpark and boto3 pipeline with 50-thread parallel file discovery, processing 1M+ parquet files a day.",
    ],
    stack: ["Python", "R", "PySpark", "AWS S3", "pytest", "WireMock", "Docker"],
  },
  {
    role: "Software Engineering Intern, Observability and Data Platform",
    company: "Ericsson",
    location: "Ottawa, Ontario",
    dates: "Sep 2025 – Dec 2025",
    logo: ericsson,
    summary: "Built an OpenTelemetry pipeline handling 10M+ logs a day.",
    highlights: [
      "Built a distributed OpenTelemetry pipeline in Go that consumes Kafka streams and exports to PostgreSQL and VictoriaMetrics, cutting polling latency from 15 minutes to under 3.",
      "Built real-time dashboards in TypeScript and AngularJS that made fault analysis 30% faster for the Cloud RAN team.",
      "Built Jenkins and Spinnaker pipelines to validate and deploy CSAR packages, improving release efficiency by 15%.",
    ],
    stack: ["Go", "OpenTelemetry", "Kafka", "PostgreSQL", "VictoriaMetrics", "OpenSearch", "AngularJS", "Jenkins"],
  },
  {
    role: "Engineering Lead",
    company: "Taylor Systems",
    location: "Mississauga, Ontario",
    dates: "May 2025 – Aug 2025",
    summary: "Led 10 engineers building firmware and IoT backends at a smart-home startup.",
    highlights: [
      "Ran daily standups, owned the roadmap and ticket triage, and scoped projects with company leadership.",
      "Built C++ libraries to control 12+ industrial devices over Modbus RTU / RS-485, extending range to 1.2 km and reducing packet loss by 40%.",
      "Wrote I²C and UART drivers for ESP32 microcontrollers that stream sensor data in under 50 ms.",
      "Built a real-time WebSocket backend with Prometheus metrics, improving throughput by 300%.",
      "Scripted flashing and validation in Python and Bash, taking technician setup from 45 minutes to under 5.",
    ],
    stack: ["C++", "ESP32", "Modbus RTU", "Python", "WebSocket", "MQTT", "Prometheus"],
  },
  {
    role: "Software Team Lead",
    company: "McMaster Aerial Robotics Team",
    location: "Hamilton, Ontario",
    dates: "Jan 2025 – Aug 2025",
    summary: "Led a team of 16 building object detection and autonomous navigation for drones.",
    highlights: [
      "Developed real-time obstacle avoidance with OpenCV and YOLO (PyTorch).",
      "Taught PCB design workshops in Altium, reducing hardware integration errors by 40%.",
      "Oversaw the team's Next.js website and its migration to AWS.",
    ],
    stack: ["PyTorch", "OpenCV", "Python", "Next.js", "AWS", "Altium"],
  },
  {
    role: "Webmaster",
    company: "IEEE McMaster Student Branch",
    location: "Hamilton, Ontario",
    dates: "Nov 2024 – Present",
    summary: "Build and deploy the student branch's public website.",
    highlights: [
      "Built the frontend with Next.js and Tailwind.",
      "Used Docker and Kubernetes for deployment on a local Raspberry Pi cluster.",
      "Developed authentication with Prisma, PostgreSQL, OAuth and Bcrypt.",
    ],
    stack: ["Next.js", "Tailwind", "Docker", "Kubernetes", "PostgreSQL", "Prisma"],
    shots: [
      { src: ieee01, alt: "IEEE McMaster website home page" },
      { src: ieee02, alt: "IEEE McMaster website, second view" },
    ],
  },
  {
    role: "Frontend Developer",
    company: "Baitul Jannah Islamic Center",
    location: "Scarborough, Ontario",
    dates: "Jun 2024 – Sep 2024",
    summary: "Built and launched a responsive community website in React, increasing engagement by 40%.",
    highlights: [],
    stack: ["React", "JavaScript", "CSS"],
    shots: [
      { src: bjic01, alt: "BJIC website overview" },
      { src: bjic02, alt: "BJIC website, second section" },
      { src: bjic03, alt: "BJIC website, third section" },
      { src: bjic04, alt: "BJIC donation payment screen" },
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Go", "TypeScript", "JavaScript", "Java", "SQL", "C / C++", "Bash"] },
  { group: "Frameworks", items: ["Spring Boot", "React", "Next.js", "Express", "PyTorch", "TensorFlow", "OpenCV"] },
  { group: "Data and infrastructure", items: ["Kafka", "PySpark", "OpenTelemetry", "PostgreSQL", "AWS", "Kubernetes", "Docker", "Jenkins"] },
];
