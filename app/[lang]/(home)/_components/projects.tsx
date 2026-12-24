"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import activeNavbarIndex from "@/app/lib/activeNavbarIndex";
import type {
	ImageCarouselLabelsData,
	ProjectModalLabelsData,
	ProjectsSectionData,
} from "@/types/locale";
import type { Project, ProjectStatusColor } from "@/types/project";
import {
	defaultProjectIcon,
	defaultTechIcon,
	projectIcons,
	techIcons,
} from "./projectIcons";
import ProjectModal from "./projectModal";

const statusColorClasses: Record<ProjectStatusColor, string> = {
	success: "bg-success/10 text-success",
	warning: "bg-warning/10 text-warning",
	error: "bg-error/10 text-error",
	info: "bg-info/10 text-info",
};

const projectPreviewGradients: Record<string, string> = {
	violet: "from-violet-500/20 via-indigo-500/10 to-background",
	blue: "from-blue-500/20 via-cyan-500/10 to-background",
	fuchsia: "from-fuchsia-500/20 via-purple-500/10 to-background",
	emerald: "from-emerald-500/20 via-teal-500/10 to-background",
	amber: "from-amber-500/20 via-orange-500/10 to-background",
	rose: "from-rose-500/20 via-pink-500/10 to-background",
	primary: "from-primary/20 via-accent-blue/10 to-background",
};

const defaultProjectPreviewGradient = projectPreviewGradients.primary;

function resolvePreviewGradient(preview: string | null | undefined): string {
	const trimmed = preview?.trim() ?? "";

	if (!trimmed) {
		return defaultProjectPreviewGradient;
	}

	return projectPreviewGradients[trimmed] ?? trimmed;
}

interface ProjectsProps {
	projects: Project[];
	data: ProjectsSectionData;
	modalLabels: ProjectModalLabelsData;
	carouselLabels: ImageCarouselLabelsData;
}

export default function Projects({
	projects,
	data,
	modalLabels,
	carouselLabels,
}: ProjectsProps) {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
							{data.eyebrow}
						</span>
					</div>

					<h2
						id="projects-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						{data.headingPrefix}{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							{data.headingHighlight}
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						{data.intro}
					</p>
				</div>

				{/* Project Cards */}
				{projects.length > 0 ? (
					<div className="flex flex-col md:flex-row flex-wrap items-stretch gap-7">
						{projects.map((project) => {
							const ProjectIcon =
								projectIcons[project.iconKey] ?? defaultProjectIcon;

							return (
								<article
									key={project.slug}
									className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 sm:basis-[calc(50%-14px)] lg:basis-[calc(33.333%-19px)]"
								>
									{/* Project Preview */}
									<div
										className={`relative flex aspect-16/10 items-center justify-center overflow-hidden bg-linear-to-br ${resolvePreviewGradient(project.preview)}`}
									>
										{/* Decorative Background */}
										<div className="absolute inset-0 opacity-20">
											<div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-muted)_1px,transparent_0)] bg-size-[20px_20px]" />
										</div>

										{/* Project Number */}
										<span className="absolute top-5 left-5 text-sm font-bold tracking-widest text-foreground-secondary/70">
											{data.projectBadgePrefix} / {project.number}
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
												className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusColorClasses[project.statusColor]}`}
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
											{project.technologies
												.flatMap((group) => group.data)
												.filter(
													(technology, index, list) =>
														list.findIndex(
															(item) => item.name === technology.name,
														) === index,
												)
												.map((technology) => {
													const TechnologyIcon =
														techIcons[technology.iconKey] ?? defaultTechIcon;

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
											<button
												type="button"
												onClick={() => setSelectedProject(project)}
												aria-label={[
													data.viewDetailsAriaLabelPrefix,
													project.name,
													data.viewDetailsAriaLabelSuffix,
												]
													.filter(Boolean)
													.join(" ")}
												className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
											>
												{data.viewDetailsLabel}
												<ExternalLink size={16} />
											</button>
										</div>
									</div>
								</article>
							);
						})}
					</div>
				) : (
					<div className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-muted">
						{data.emptyProjects}
					</div>
				)}

				{/* View More Projects */}
				<div className="mt-12 flex justify-center">
					<Link
						href="#contact"
						onClick={() => activeNavbarIndex(5)}
						className="group inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-7 py-3.5 font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-elevated"
					>
						{data.ctaLabel}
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
				labels={modalLabels}
				carouselLabels={carouselLabels}
			/>
		</section>
	);
}
