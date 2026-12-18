import { Globe } from "lucide-react";

import {
	SiReact,
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiMysql,
	SiGithubactions,
	SiDocker,
} from "react-icons/si";

export const personalPortfolio = {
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
	icon: Globe,
	role: "Full-Stack Developer",
	duration: "10 December 2026 - now",
	type: "Personal Project",
	technologies: [
		{
			category: "Frontend",
			data: [
				{ name: "React", icon: SiReact },
				{ name: "TypeScript", icon: SiTypescript },
				{ name: "Tailwind CSS", icon: SiTailwindcss },
				{ name: "Next.js", icon: SiNextdotjs },
			],
		},
		{
			category: "Backend",
			data: [{ name: "Next.js", icon: SiNextdotjs }],
		},
		{
			category: "Database",
			data: [{ name: "MySQL", icon: SiMysql }],
		},
		{
			category: "DevOps & Tools",
			data: [
				{ name: "Github Action", icon: SiGithubactions },
				{ name: "Docker", icon: SiDocker },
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
