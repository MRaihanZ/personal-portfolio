import { ShoppingBag } from "lucide-react";

import { SiGo, SiReact, SiPostgresql, SiDocker } from "react-icons/si";

export const subcommerce = {
	number: "01",
	name: "Subcommerce",
	category: "E-commerce Platform",
	shortDescription:
		"A subscription-based e-commerce platform designed to provide a seamless shopping experience.",
	description:
		"A subscription-based e-commerce platform designed to provide a seamless shopping experience. Built with a focus on structured backend architecture, product management, and subscription-oriented purchasing workflows.",
	status: "Completed",
	statusColor: "success",
	icon: ShoppingBag,
	technologies: [
		{ name: "Go", icon: SiGo },
		{ name: "React", icon: SiReact },
		{ name: "PostgreSQL", icon: SiPostgresql },
		{ name: "Docker", icon: SiDocker },
	],
	preview: "from-violet-500/20 via-indigo-500/10 to-background",
	images: [
		{
			src: "/images/projects/subcommerce/1.webp",
			alt: "Subcommerce home page preview",
		},
		{
			src: "/images/projects/subcommerce/2.webp",
			alt: "Subcommerce products page preview",
		},
		{
			src: "/images/projects/subcommerce/3.webp",
			alt: "Subcommerce subscription preview",
		},
	],
	href: null,
	github: {
		type: "polyrepo",
		repository: [
			{
				title: "Subcommerce Frontend",
				link: "https://github.com/MRaihanZ/subcommerce-frontend",
			},
			{
				title: "Subcommerce Backend",
				link: "https://github.com/MRaihanZ/subcommerce-backend",
			},
		],
	},
};
