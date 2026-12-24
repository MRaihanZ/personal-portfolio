import type { Project } from "@/types/project";

export const subcommerce: Project = {
	slug: "subcommerce",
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
	iconKey: "shoppingBag",
	role: "Full-Stack Developer",
	duration: "Mar 2026 - Jun 2026 (± 4 months)",
	type: "College Assignment",
	keyFeatures: [
		{
			iconKey: "shoppingCart",
			title: "Subscription Plans",
			description: "Flexible subscription options with auto-renewal.",
		},
		{
			iconKey: "box",
			title: "Product Management",
			description: "Manage products, variants, images, and stock.",
		},
		{
			iconKey: "shield",
			title: "Secure Authentication",
			description: "Session-based auth with CSRF protection.",
		},
		{
			iconKey: "messageSquare",
			title: "Real-time Chat",
			description: "Customer-seller chat using Supabase Realtime.",
		},
	],
	technologies: [
		{
			categoryKey: "frontend",
			data: [
				{ name: "React", iconKey: "react" },
				{ name: "TypeScript", iconKey: "typescript" },
				{ name: "Tailwind CSS", iconKey: "tailwindcss" },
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
			data: [
				{ name: "PostgreSQL", iconKey: "postgresql" },
				{ name: "Supabase", iconKey: "supabase" },
			],
		},
		{
			categoryKey: "devops",
			data: [
				{ name: "Nginx", iconKey: "nginx" },
				{ name: "Docker", iconKey: "docker" },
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
