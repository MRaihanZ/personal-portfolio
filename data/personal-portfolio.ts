import type { Project } from "@/types/project";

export const personalPortfolio: Project = {
	slug: "personal-portfolio",
	number: "03",
	name: "Personal Portfolio",
	category: "Personal Website",
	shortDescription:
		"A personal portfolio website showcasing my development journey.",
	description:
		"A personal portfolio website showcasing my development journey, technical skills, featured projects, and articles. Designed to provide an overview of my experience and interests in software engineering.",
	overview:
		"A personal portfolio website built to showcase my projects, technical skills, and experience as a software developer. It serves as a central place to present my work, share my development journey, and highlight my interests in software engineering and modern web technologies.",
	status: "In Development",
	statusColor: "warning",
	iconKey: "globe",
	role: "Full-Stack Developer",
	duration: "10 December 2026 - now",
	type: "Personal Project",
	technologies: [
		{
			categoryKey: "frontend",
			data: [
				{ name: "React", iconKey: "react" },
				{ name: "TypeScript", iconKey: "typescript" },
				{ name: "Tailwind CSS", iconKey: "tailwindcss" },
				{ name: "Next.js", iconKey: "nextjs" },
			],
		},
		{
			categoryKey: "backend",
			data: [{ name: "Next.js", iconKey: "nextjs" }],
		},
		{
			categoryKey: "database",
			data: [{ name: "MySQL", iconKey: "mysql" }],
		},
		{
			categoryKey: "devops",
			data: [
				{ name: "GitHub Actions", iconKey: "githubActions" },
				{ name: "Docker", iconKey: "docker" },
			],
		},
	],
	preview: "from-fuchsia-500/20 via-purple-500/10 to-background",
	images: [
		{
			src: "/images/projects/personal portfolio/1.webp",
			alt: "Personal portfolio hero section preview",
		},
		{
			src: "/images/projects/personal portfolio/2.webp",
			alt: "Personal portfolio technical skills section preview",
		},
		{
			src: "/images/projects/personal portfolio/3.webp",
			alt: "Personal portfolio featured projects section preview",
		},
		{
			src: "/images/projects/personal portfolio/4.webp",
			alt: "Personal portfolio experience & education section preview",
		},
	],
	systemArchitecture: {
		src: "/images/projects/personal portfolio/1.webp",
		alt: "Personal Portfolio System Architecture",
	},
	href: null,
	github: {
		type: "monorepo",
		repository: [
			{
				title: "Personal Portfolio",
				link: "https://github.com/MRaihanZ/personal-portfolio",
			},
		],
	},
};
