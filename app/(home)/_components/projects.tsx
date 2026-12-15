"use client";

import { useState } from "react";
import Link from "next/link";

import {
	ArrowUpRight,
	ExternalLink,
	ShoppingBag,
	BriefcaseBusiness,
	Globe,
} from "lucide-react";

import {
	SiGithub,
	SiGo,
	SiReact,
	SiPostgresql,
	SiDocker,
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiZod,
} from "react-icons/si";
import { FaCode } from "react-icons/fa6";
import activeNavbarIndex from "@/app/lib/activeNavbarIndex";
import ProjectModal from "./projectModal";

const projects = [
	{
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
	},
	{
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
	},
	{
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
					title: "Applylog",
					link: "https://github.com/MRaihanZ/personal-portfolio",
				},
			],
		},
	},
];

export default function Projects() {
	const [selectedProject, setSelectedProject] = useState<
		(typeof projects)[number] | null
	>(null);

	return (
		<section
			id="projects"
			aria-labelledby="projects-heading"
			className="relative overflow-hidden"
		>
			<div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

			<div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
				{/* Section Heading */}
				<div className="mb-14 flex flex-col items-start">
					<div className="mb-4 flex items-center gap-3">
						<span className="h-0.5 w-8 bg-primary-light" />

						<span className="text-sm font-semibold tracking-[0.2em] text-primary-light">
							FEATURED PROJECTS
						</span>
					</div>

					<h2
						id="projects-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						Things I&apos;ve{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							Built
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						A collection of projects I&apos;ve developed, exploring different
						aspects of software engineering, from full-stack web applications to
						frontend experiences and personal experiments.
					</p>
				</div>

				{/* Project Cards */}
				<div className="flex flex-col md:flex-row flex-wrap items-stretch gap-7">
					{projects.map((project) => {
						const ProjectIcon = project.icon;

						return (
							<article
								key={project.number}
								className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 sm:basis-[calc(50%-14px)] lg:basis-[calc(33.333%-19px)]"
							>
								{/* Project Preview */}
								<div
									className={`relative flex aspect-16/10 items-center justify-center overflow-hidden bg-linear-to-br ${project.preview}`}
								>
									{/* Decorative Background */}
									<div className="absolute inset-0 opacity-20">
										<div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-muted)_1px,transparent_0)] bg-size-[20px_20px]" />
									</div>

									{/* Project Number */}
									<span className="absolute top-5 left-5 text-sm font-bold tracking-widest text-foreground-secondary/70">
										PROJECT / {project.number}
									</span>

									{/* Project Icon */}
									<div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/10 bg-surface/80 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
										<ProjectIcon
											size={46}
											strokeWidth={1.5}
											className="text-primary-light"
										/>
									</div>

									{/* Project Category */}
									<span className="absolute right-5 bottom-5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground-secondary backdrop-blur-md">
										{project.category}
									</span>
								</div>

								{/* Project Content */}
								<div className="flex flex-1 flex-col p-6">
									{/* Title and Status */}
									<div className="flex items-start justify-between gap-3">
										<div>
											<h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary-light">
												{project.name}
											</h3>

											<p className="mt-1 text-sm text-muted">
												{project.category}
											</p>
										</div>

										<span
											className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
												project.statusColor === "success"
													? "bg-success/10 text-success"
													: "bg-warning/10 text-warning"
											}`}
										>
											{project.status}
										</span>
									</div>

									{/* Description */}
									<p className="mt-5 text-sm leading-7 text-muted">
										{project.description}
									</p>

									{/* Technologies */}
									<div className="mt-6 mb-6 flex flex-wrap gap-2">
										{project.technologies.map((technology) => {
											const TechnologyIcon = technology.icon;

											return (
												<span
													key={technology.name}
													className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background-secondary px-2.5 py-2 text-xs font-medium text-foreground-secondary"
												>
													<TechnologyIcon className="size-3.5 text-primary-light" />

													{technology.name}
												</span>
											);
										})}
									</div>

									{/* Project Actions */}
									<div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-6">
										{/* {project.href.length == 1 ? (
											<Link
												href={project.href[0]}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={`View ${project.name} project`}
												className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
											>
												View Project
												<ExternalLink size={16} />
											</Link>
										) : (
											<div className="flex flex-col w-full gap-2">
												<Link
													href={project.href[0]}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`View ${project.name} project`}
													className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
												>
													View Frontend Project
													<ExternalLink size={16} />
												</Link>
												<Link
													href={project.href[1]}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`View ${project.name} project`}
													className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
												>
													View Backend Project
													<ExternalLink size={16} />
												</Link>
											</div>
										)} */}
										<button
											type="button"
											onClick={() => setSelectedProject(project)}
											aria-label={`View ${project.name} details`}
											className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
										>
											View Details
											<ExternalLink size={16} />
										</button>
										{/* <Link
											href={project.github}
											aria-label={`${project.name} GitHub repository`}
											className="flex h-11 w-12 items-center justify-center rounded-xl border border-border bg-background-secondary text-foreground-secondary transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary-light"
										>
											<SiGithub size={19} />
										</Link> */}
									</div>
								</div>
							</article>
						);
					})}
				</div>

				{/* View More Projects */}
				<div className="mt-12 flex justify-center">
					<Link
						href="#contact"
						onClick={() => activeNavbarIndex(5)}
						className="group inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-7 py-3.5 font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-elevated"
					>
						Interested in My Work?
						<ArrowUpRight
							size={19}
							className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
						/>
					</Link>
				</div>
			</div>
			<ProjectModal
				project={selectedProject}
				onClose={() => setSelectedProject(null)}
			/>
		</section>
	);
}
