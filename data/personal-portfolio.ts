import { Globe } from "lucide-react";

import { SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

export const personalPortfolio = {
	number: "03",
	name: "Personal Portfolio",
	category: "Personal Website",
	shortDescription:
		"A personal portfolio website showcasing my development journey.",
	description:
		"A personal portfolio website showcasing my development journey, technical skills, featured projects, and articles. Designed to provide an overview of my experience and interests in software engineering.",
	status: "Completed",
	statusColor: "success",
	icon: Globe,
	technologies: [
		{ name: "Next.js", icon: SiNextdotjs },
		{ name: "TypeScript", icon: SiTypescript },
		{ name: "Tailwind CSS", icon: SiTailwindcss },
	],
	preview: "from-fuchsia-500/20 via-purple-500/10 to-background",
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
