import { ShoppingBag } from "lucide-react";
import {
	FiBox,
	FiMessageSquare,
	FiShield,
	FiShoppingCart,
} from "react-icons/fi";

import {
	SiGo,
	SiGin,
	SiReact,
	SiPostgresql,
	SiSupabase,
	SiNginx,
	SiDocker,
	SiTypescript,
	SiTailwindcss,
} from "react-icons/si";

export const subcommerce = {
	number: "01",
	name: "Subcommerce",
	category: "E-commerce Platform",
	shortDescription:
		"A subscription-based e-commerce platform designed to provide a seamless shopping experience.",
	description:
		"A subscription-based e-commerce platform designed to provide a seamless shopping experience. Built with a focus on structured backend architecture, product management, and subscription-oriented purchasing workflows.",
	overview:
		"Subcommerce is an e-commerce web application that allows users to purchase products or subscribe to certain products with flexible plans (monthly, quarterly, or yearly). The system also provides a seller dashboard to manage products, orders, and subscriptions.",
	status: "Completed",
	statusColor: "success",
	icon: ShoppingBag,
	role: "Full-Stack Developer",
	duration: "Mar 2026 - Jun 2026 (± 4 months)",
	type: "College Assignment",
	keyFeatures: [
		{
			icon: FiShoppingCart,
			title: "Subscription Plans",
			description: "Flexible subscription options with auto-renewal.",
		},
		{
			icon: FiBox,
			title: "Product Management",
			description: "Manage products, variants, images, and stock.",
		},
		{
			icon: FiShield,
			title: "Secure Authentication",
			description: "Session-based auth with CSRF protection.",
		},
		{
			icon: FiMessageSquare,
			title: "Real-time Chat",
			description: "Customer-seller chat using Supabase Realtime.",
		},
	],
	technologies: [
		{
			category: "Frontend",
			data: [
				{ name: "React", icon: SiReact },
				{ name: "TypeScript", icon: SiTypescript },
				{ name: "Tailwind CSS", icon: SiTailwindcss },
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
			data: [
				{ name: "PostgreSQL", icon: SiPostgresql },
				{ name: "Supabase", icon: SiSupabase },
			],
		},
		{
			category: "DevOps & Tools",
			data: [
				{ name: "Nginx", icon: SiNginx },
				{ name: "Docker", icon: SiDocker },
			],
		},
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
	systemArchitecture: {
		src: "/images/projects/subcommerce/1.webp",
		alt: "Subcommerce System Architecture",
	},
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
