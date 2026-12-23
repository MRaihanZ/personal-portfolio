"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	CirclePlay,
	ExternalLink,
	Layers,
	Network,
	X,
	type LucideIcon,
	Calendar,
	Code2,
	Info,
	Link2,
	Rocket,
	Tag,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
	FiDatabase,
	FiLayers,
	FiMonitor,
	FiServer,
	FiSettings,
} from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import enLocale from "@/data/locales/en.json";
import type {
	ImageCarouselLabelsData,
	LocaleData,
	ProjectModalLabelsData,
} from "@/types/locale";
import ImageCarousel, { type CarouselImage } from "./imageCarousel";
import InfoCard from "./infoCard";
import TechBadge from "./techBadge";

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
	keyFeatures?: {
		icon: IconType;
		title: string;
		description: string;
	}[];
	technologies?: {
		category: string;
		icon?: IconType;
		data: {
			name: string;
			icon: IconType;
		}[];
	}[];
	github?: GithubRepo;
	href?: string | null;
	liveDemo?: string | null;
	images?: CarouselImage[];
	systemArchitecture?: {
		src: string;
		alt: string;
	};
}

const defaultModalLabels: ProjectModalLabelsData = (enLocale as LocaleData)
	.projectModal;

interface ProjectModalProps {
	project: ProjectModalData | null;
	onClose: () => void;
	enableLiveDemo?: boolean;
	labels?: ProjectModalLabelsData;
	carouselLabels?: ImageCarouselLabelsData;
}

function getCardSlotClass(count: number) {
	return count > 4
		? "basis-full sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(25%-0.75rem)]"
		: "min-w-[200px] flex-1";
}

function getTechCategoryIcon(category: string): IconType {
	switch (category.toLowerCase()) {
		case "frontend":
			return FiMonitor;
		case "backend":
			return FiServer;
		case "database":
			return FiDatabase;
		case "devops & tools":
			return FiSettings;
		default:
			return FiLayers;
	}
}

export default function ProjectModal({
	project,
	onClose,
	enableLiveDemo,
	labels = defaultModalLabels,
	carouselLabels,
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
	const liveDemoAriaLabel = `${labels.liveDemoAriaLabelPrefix} ${project.name} ${labels.liveDemoAriaLabelSuffix}`;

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
						aria-label={labels.closeAriaLabel}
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
										aria-label={`${repo.title} ${labels.githubRepoAriaLabelSuffix}`}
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
										aria-label={liveDemoAriaLabel}
										className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background-secondary px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-elevated"
									>
										<CirclePlay size={17} />
										{labels.liveDemoLabel}
										<ExternalLink size={14} />
									</Link>
								) : (
									<button
										type="button"
										disabled={!isLiveDemoEnabled}
										aria-label={liveDemoAriaLabel}
										className="flex-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background-secondary px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-50"
									>
										<CirclePlay size={17} />
										{labels.liveDemoLabel}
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
								labels={carouselLabels}
							/>
						</div>
					</div>

					{/* Second Section: Project Overview & Metadata */}
					<div className="grid grid-cols-1 gap-8 border-b border-border py-8 lg:grid-cols-12">
						<div className="lg:col-span-6">
							<div className="flex items-center gap-2.5">
								<Info size={20} className="shrink-0 text-primary-light" />
								<h3 className="text-lg font-bold text-foreground">
									{labels.overviewHeading}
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
									{labels.metadata.role}
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.role || labels.metadata.emptyValue}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-center gap-3 py-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Calendar size={15} className="shrink-0 text-muted" />
									{labels.metadata.duration}
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.duration || labels.metadata.emptyValue}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-center gap-3 py-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Tag size={15} className="shrink-0 text-muted" />
									{labels.metadata.type}
								</span>
								<span className="text-xs font-medium text-foreground sm:text-sm">
									{project.type || labels.metadata.emptyValue}
								</span>
							</div>

							<div className="grid grid-cols-[120px_1fr] items-start gap-3 pt-3">
								<span className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
									<Link2 size={15} className="shrink-0 text-muted" />
									{labels.metadata.repository}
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
										<span className="text-xs text-muted sm:text-sm">
											{labels.metadata.emptyValue}
										</span>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Third Section: Key Features */}
					<div className="border-b border-border py-8">
						<div className="flex items-center gap-2.5">
							<Rocket size={20} className="shrink-0 text-primary-light" />
							<h3 className="text-lg font-bold text-foreground">
								{labels.keyFeaturesHeading}
							</h3>
						</div>

						{project.keyFeatures && project.keyFeatures.length > 0 ? (
							<div className="mt-4 flex flex-wrap justify-center gap-4">
								{project.keyFeatures.map((feature) => (
									<div
										key={feature.title}
										className={getCardSlotClass(
											project.keyFeatures?.length ?? 0,
										)}
									>
										<InfoCard
											icon={feature.icon}
											title={feature.title}
											contentType="text"
											content={feature.description}
										/>
									</div>
								))}
							</div>
						) : (
							<p className="mt-3 text-sm text-muted">
								{labels.emptyKeyFeatures}
							</p>
						)}
					</div>

					{/* Fourth Section: Technology Stack */}
					<div className="border-b border-border py-8">
						<div className="flex items-center gap-2.5">
							<Layers size={20} className="shrink-0 text-primary-light" />
							<h3 className="text-lg font-bold text-foreground">
								{labels.techStackHeading}
							</h3>
						</div>

						{project.technologies && project.technologies.length > 0 ? (
							<div className="mt-4 flex flex-wrap justify-center gap-4">
								{project.technologies.map((group) => (
									<div
										key={group.category}
										className={getCardSlotClass(
											project.technologies?.length ?? 0,
										)}
									>
										<InfoCard
											icon={group.icon ?? getTechCategoryIcon(group.category)}
											title={group.category}
											contentType="component"
											content={
												<div className="flex flex-wrap gap-2">
													{group.data.map((tech) => (
														<TechBadge
															key={tech.name}
															icon={tech.icon}
															name={tech.name}
														/>
													))}
												</div>
											}
										/>
									</div>
								))}
							</div>
						) : (
							<p className="mt-3 text-sm text-muted">{labels.emptyTechStack}</p>
						)}
					</div>

					{/* Fifth Section: System Architecture */}
					<div className="pt-8">
						<div className="flex items-center gap-2.5">
							<Network size={20} className="shrink-0 text-primary-light" />
							<h3 className="text-lg font-bold text-foreground">
								{labels.systemArchitectureHeading}
							</h3>
						</div>

						<div className="mt-4 flex flex-wrap justify-center gap-4">
							<div className={getCardSlotClass(1)}>
								<InfoCard
									contentType="component"
									content={
										<div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface">
											<Image
												src={
													project.systemArchitecture?.src ??
													"/images/hero-workspace.webp"
												}
												alt={
													project.systemArchitecture?.alt ??
													`${project.name} ${labels.systemArchitectureAltSuffix}`
												}
												fill
												sizes="(max-width: 1024px) 100vw, 900px"
												className="object-cover"
											/>
										</div>
									}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
