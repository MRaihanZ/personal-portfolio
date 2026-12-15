import { BriefcaseBusiness } from "lucide-react";

import {
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiZod,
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
	status: "In Development",
	statusColor: "warning",
	icon: BriefcaseBusiness,
	technologies: [
		{ name: "Next.js", icon: SiNextdotjs },
		{ name: "TypeScript", icon: SiTypescript },
		{ name: "Tailwind CSS", icon: SiTailwindcss },
		{ name: "Zod", icon: SiZod },
		{ name: "Zustand", icon: FaCode },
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
