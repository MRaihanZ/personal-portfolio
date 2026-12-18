import { BriefcaseBusiness } from "lucide-react";

import {
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiZod,
	SiReact,
	SiDocker,
	SiPostgresql,
	SiGo,
	SiGin,
	SiCaddy,
} from "react-icons/si";

import { FaCode } from "react-icons/fa";

export const applylog = {
	number: "02",
	name: "ApplyLog",
	category: "Job Application Tracker",
	shortDescription:
		"A web-based job application tracker designed to help users organize their job application.",
	description:
		"A web-based job application tracker designed to help users organize their job search, manage application progress, and keep track of their career opportunities through a centralized dashboard.",
	overview:
		"ApplyLog is a web-based job application tracking platform designed to help users organize and manage their job search activities. It provides a centralized dashboard to track job applications, manage company information, monitor application statuses, and visualize job search progress through statistics.",
	status: "In Development",
	statusColor: "warning",
	icon: BriefcaseBusiness,
	role: "Full-Stack Developer",
	duration: "13 November 2026 - now",
	type: "Personal Project",
	technologies: [
		{
			category: "Frontend",
			data: [
				{ name: "React", icon: SiReact },
				{ name: "TypeScript", icon: SiTypescript },
				{ name: "Tailwind CSS", icon: SiTailwindcss },
				{ name: "Zod", icon: SiZod },
				{ name: "Zustand", icon: FaCode },
				{ name: "Next.js", icon: SiNextdotjs },
			],
		},
		{
			category: "Backend",
			data: [
				{ name: "Go", icon: SiGo },
				{ name: "Gin", icon: SiGin },
			],
		},
		{
			category: "Database",
			data: [{ name: "PostgreSQL", icon: SiPostgresql }],
		},
		{
			category: "DevOps & Tools",
			data: [
				{ name: "Docker", icon: SiDocker },
				{ name: "Caddy", icon: SiCaddy },
			],
		},
	],
	preview: "from-blue-500/20 via-cyan-500/10 to-background",
	images: [
		{
			src: "/images/projects/applylog/1.webp",
			alt: "Applylog home page preview",
		},
		{
			src: "/images/projects/applylog/2.webp",
			alt: "Applylog products page preview",
		},
		{
			src: "/images/projects/applylog/3.webp",
			alt: "Applylog subscription preview",
		},
		{
			src: "/images/projects/applylog/4.webp",
			alt: "Applylog subscription preview",
		},
		{
			src: "/images/projects/applylog/5.webp",
			alt: "Applylog subscription preview",
		},
	],
	systemArchitecture: {
		src: "/images/projects/applylog/3.webp",
		alt: "ApplyLog System Architecture",
	},
	href: null,
	github: {
		type: "monorepo",
		repository: [
			{
				title: "Applylog",
				link: "https://github.com/MRaihanZ/applylog",
			},
		],
	},
};
