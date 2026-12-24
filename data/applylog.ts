import type { Project } from "@/types/project";

export const applylog: Project = {
	slug: "applylog",
	number: "02",
	name: "ApplyLog",
	category: "Job Application Tracker",
	shortDescription:
		"A web-based job application tracker designed to help users organize their job applications.",
	description:
		"A web-based job application tracker designed to help users organize their job search, manage application progress, and keep track of their career opportunities through a centralized dashboard.",
	overview:
		"ApplyLog is a web-based job application tracking platform designed to help users organize and manage their job search activities. It provides a centralized dashboard to track job applications, manage company information, monitor application statuses, and visualize job search progress through statistics.",
	status: "In Development",
	statusColor: "warning",
	iconKey: "briefcaseBusiness",
	role: "Full-Stack Developer",
	duration: "13 November 2026 - now",
	type: "Personal Project",
	technologies: [
		{
			categoryKey: "frontend",
			data: [
				{ name: "React", iconKey: "react" },
				{ name: "TypeScript", iconKey: "typescript" },
				{ name: "Tailwind CSS", iconKey: "tailwindcss" },
				{ name: "Zod", iconKey: "zod" },
				{ name: "Zustand", iconKey: "code" },
				{ name: "Next.js", iconKey: "nextjs" },
			],
		},
		{
			categoryKey: "backend",
			data: [
				{ name: "Go", iconKey: "go" },
				{ name: "Gin", iconKey: "gin" },
			],
		},
		{
			categoryKey: "database",
			data: [{ name: "PostgreSQL", iconKey: "postgresql" }],
		},
		{
			categoryKey: "devops",
			data: [
				{ name: "Docker", iconKey: "docker" },
				{ name: "Caddy", iconKey: "caddy" },
			],
		},
	],
	preview: "from-blue-500/20 via-cyan-500/10 to-background",
	images: [
		{
			src: "/images/projects/applylog/1.webp",
			alt: "ApplyLog preview 1",
		},
		{
			src: "/images/projects/applylog/2.webp",
			alt: "ApplyLog preview 2",
		},
		{
			src: "/images/projects/applylog/3.webp",
			alt: "ApplyLog preview 3",
		},
		{
			src: "/images/projects/applylog/4.webp",
			alt: "ApplyLog preview 4",
		},
		{
			src: "/images/projects/applylog/5.webp",
			alt: "ApplyLog preview 5",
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
				title: "ApplyLog",
				link: "https://github.com/MRaihanZ/applylog",
			},
		],
	},
};
