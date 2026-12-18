"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
	CirclePlay,
	ExternalLink,
	X,
	type LucideIcon,
	Calendar,
	Code2,
	Info,
	Link2,
	Tag,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import ImageCarousel, { type CarouselImage } from "./imageCarousel";

interface GithubRepo {
	type: string;
	repository: {
		title: string;
		link: string;
	}[];
}

export interface ProjectModalData {
	number: string;
	name: string;
	category: string;
	shortDescription: string;
	description: string;
	overview?: string;
	status: string;
	statusColor: string;
	icon: LucideIcon;
	role?: string;
	duration?: string;
	type?: string;
	github?: GithubRepo;
	href?: string | null;
	liveDemo?: string | null;
	images?: CarouselImage[];
}

interface ProjectModalProps {
	project: ProjectModalData | null;
	onClose: () => void;
	enableLiveDemo?: boolean;
}

export default function ProjectModal({
	project,
	onClose,
	enableLiveDemo,
}: ProjectModalProps) {
	useEffect(() => {
		if (!project) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [project, onClose]);

	if (!project) return null;

	const ProjectIcon = project.icon;
	const liveDemoUrl = project.href ?? project.liveDemo ?? null;
	const isLiveDemoEnabled =
		enableLiveDemo !== undefined ? enableLiveDemo : Boolean(liveDemoUrl);
	const githubRepos = !project.github
		? []
		: project.github.type === "monorepo"
			? project.github.repository.slice(0, 1)
			: project.github.repository;

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="project-modal-title"
			onClick={onClose}
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
		>
			<div
				onClick={(event) => event.stopPropagation()}
				className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/50"
			>
				{/* Modal Header */}
				<div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
					<div className="flex min-w-0 items-center gap-3.5">
						<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary-light">
							<ProjectIcon size={22} strokeWidth={1.75} />
						</div>

						<div className="min-w-0">
							<div className="flex flex-wrap items-center gap-2.5">
								<h3
									id="project-modal-title"
									className="truncate text-lg font-bold text-foreground"
								>
									{project.name}
								</h3>

								<span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary-light">
									{project.category}
								</span>
							</div>

							<p className="mt-0.5 truncate text-xs text-muted sm:text-sm">
								{project.shortDescription}
							</p>
						</div>
					</div>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close project modal"
						className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors hover:border-primary/50 hover:text-foreground"
					>
						<X size={18} />
					</button>
				</div>

				{/* Modal Body */}
				<div className="flex-1 overflow-y-auto p-6 sm:p-8">
					{/* First Section: Project Intro & Image Carousel */}
					<div className="grid grid-cols-1 items-center gap-8 border-b border-border pb-8 lg:grid-cols-12">
						<div className="lg:col-span-5">
							<h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
								{project.name}
							</h2>

							<p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
								{project.description}
							</p>

							<div className="mt-6 flex flex-wrap items-center gap-3">
								{githubRepos.map((repo) => (
									<Link
										key={repo.link}
										href={repo.link}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${repo.title} GitHub repository`}
										className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
									>
										<SiGithub size={20} />
										{repo.title}
										<ExternalLink size={17} />
									</Link>
								))}

								{isLiveDemoEnabled && liveDemoUrl ? (
									<Link
										href={liveDemoUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Open ${project.name} live demo`}
										className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background-secondary px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-elevated"
									>
										<CirclePlay size={17} />
										Live Demo
										<ExternalLink size={14} />
									</Link>
								) : (
									<button
										type="button"
										disabled={!isLiveDemoEnabled}
										aria-label={`Open ${project.name} live demo`}
										className="flex-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background-secondary px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-50"
									>
										<CirclePlay size={17} />
										Live Demo
										<ExternalLink size={14} />
									</button>
								)}
							</div>
						</div>

						<div className="lg:col-span-7">
							<ImageCarousel
								key={project.number}
								images={project.images}
								projectName={project.name}
							/>
						</div>
					</div>

					{/* Second Section: Project Overview & Metadata */}
					<div className="grid grid-cols-1 gap-8 border-b border-border py-8 lg:grid-cols-12">
						<div className="lg:col-span-6">
							<div className="flex items-center gap-2.5">
								<Info size={20} className="shrink-0 text-primary-light" />
								<h3 className="text-lg font-bold text-foreground">
									Project Overview
								</h3>
							</div>

							<p className="mt-3 text-sm leading-relaxed text-muted">
								{project.overview || project.description}
							</p>
						</div>

						<div className="grid grid-cols-1 divide-y divide-border/60 lg:col-span-6 lg:border-l lg:border-border lg:pl-8">
							<div className="grid grid-cols-[120px_1fr] items-center gap-3 pb-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Code2 size={15} className="shrink-0 text-muted" />
									Role
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.role || "-"}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-center gap-3 py-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Calendar size={15} className="shrink-0 text-muted" />
									Duration
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.duration || "-"}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-center gap-3 py-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Tag size={15} className="shrink-0 text-muted" />
									Type
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.type || "-"}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-start gap-3 pt-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Link2 size={15} className="shrink-0 text-muted" />
									Repository
								</span>
								<div className="flex flex-col gap-1">
									{githubRepos.length > 0 ? (
										githubRepos.map((repo) => (
											<Link
												key={repo.link}
												href={repo.link}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-1.5 break-all text-xs font-medium text-primary-light transition-colors hover:text-primary-hover sm:text-sm"
											>
												{repo.link.replace(/^https?:\/\//, "")}
												<ExternalLink size={13} className="shrink-0" />
											</Link>
										))
									) : (
										<span className="text-xs text-muted sm:text-sm">-</span>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Remaining Sections Placeholder */}
					<div className="pt-6">
						<p className="text-sm text-muted">
							Additional project details for {project.name} will be added here.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
