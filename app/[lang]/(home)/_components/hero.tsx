"use client";

import Image from "next/image";
import Link from "next/link";

import {
	ArrowRight,
	Code2,
	FileText,
	Laptop,
	Server,
	Box,
	Gauge,
	CheckCircle2,
	type LucideIcon,
} from "lucide-react";

import type { IconType } from "react-icons";
import {
	SiGo,
	SiReact,
	SiNextdotjs,
	SiPostgresql,
	SiDocker,
} from "react-icons/si";

import activeNavbarIndex from "@/app/lib/activeNavbarIndex";
import enLocale from "@/data/locales/en.json";
import type {
	HeroExpertiseIcon,
	HeroSectionData,
	HeroTechIcon,
	LocaleData,
} from "@/types/locale";

const techIcons: Record<HeroTechIcon, IconType> = {
	go: SiGo,
	react: SiReact,
	nextjs: SiNextdotjs,
	postgresql: SiPostgresql,
	docker: SiDocker,
};

const expertiseIcons: Record<HeroExpertiseIcon, LucideIcon> = {
	laptop: Laptop,
	server: Server,
	box: Box,
	gauge: Gauge,
};

const defaultHeroData: HeroSectionData = (enLocale as LocaleData).hero;

interface HeroProps {
	data?: HeroSectionData;
}

export default function Hero({ data = defaultHeroData }: HeroProps) {
	return (
		<section
			id="home"
			aria-labelledby="hero-heading"
			className="relative overflow-hidden"
		>
			{/* Background Decoration */}
			<div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

			<div className="relative mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 lg:pt-24">
				{/* Hero Main Content */}
				<div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-10">
					{/* Introduction */}
					<div className="flex w-full flex-col items-start lg:w-1/2">
						{/* Availability Badge */}
						<div className="mb-7 inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-4 py-2">
							<span className="relative flex h-2.5 w-2.5">
								<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
								<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
							</span>

							<span className="text-sm font-medium text-success">
								{data.availabilityBadge}
							</span>
						</div>

						{/* Heading */}
						<h1
							id="hero-heading"
							className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl xl:text-6xl"
						>
							{data.headingPrefix}
							<span className="mt-2 block bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
								{data.headingHighlight}
							</span>
						</h1>

						{/* Description */}
						<p className="mt-6 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg">
							{data.description}
						</p>

						{/* Technology Badges */}
						<div className="mt-7 flex flex-wrap items-center gap-3">
							{data.technologies.map((technology) => {
								const Icon = techIcons[technology.icon];

								return (
									<div
										key={technology.name}
										className="flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 transition-colors hover:border-primary/50"
									>
										<Icon className="size-4 text-primary-light" />

										<span className="text-sm font-medium text-foreground-secondary">
											{technology.name}
										</span>
									</div>
								);
							})}
						</div>

						{/* CTA Buttons */}
						<div className="mt-9 flex w-full flex-wrap items-center gap-4">
							<Link
								href="#projects"
								onClick={() => activeNavbarIndex(3)}
								className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-primary/30"
							>
								<Code2 size={19} />
								{data.cta.projectsLabel}
								<ArrowRight size={18} />
							</Link>

							<a
								href={data.cta.cvHref}
								download
								className="inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-6 py-3.5 font-semibold text-foreground transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-surface-elevated"
							>
								<FileText size={19} />
								{data.cta.cvLabel}
							</a>
						</div>
					</div>

					{/* Hero Image */}
					<div className="relative w-full lg:w-1/2">
						{/* Image Glow */}
						<div className="pointer-events-none absolute inset-10 rounded-full bg-primary/20 blur-[100px]" />

						<div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/30">
							<Image
								src={data.image.src}
								alt={data.image.alt}
								width={1728}
								height={1024}
								priority
								sizes="(max-width: 1024px) 100vw, 50vw"
								className="h-auto w-full object-cover"
							/>

							{/* Image Overlay */}
							<div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/30 via-transparent to-transparent" />
						</div>

						{/* Floating Status Card */}
						<div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-xl border border-border bg-surface-elevated p-4 shadow-xl sm:-left-6">
							<div className="flex h-11 w-11 items-center justify-center rounded-lg bg-success/10 text-success">
								<CheckCircle2 size={23} />
							</div>

							<div>
								<p className="text-sm font-semibold text-foreground">
									{data.statusCard.title}
								</p>

								<p className="mt-1 text-xs text-muted">
									{data.statusCard.subtitle}
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Expertise Highlights */}
				<div className="mt-24 flex flex-col border-y border-border py-8 sm:flex-row sm:flex-wrap">
					{data.expertise.map((item, index) => {
						const Icon = expertiseIcons[item.icon];

						return (
							<div
								key={item.title}
								className={`flex flex-1 items-start gap-4 py-5 sm:min-w-1/2 sm:px-5 lg:min-w-0 lg:py-2 ${
									index === data.expertise.length - 4
										? "border-none sm:border-solid sm:border-border sm:border-r" // component 1
										: index === data.expertise.length - 3
											? "border-none lg:border-solid lg:border-border lg:border-r" // component 2
											: index === data.expertise.length - 2
												? "border-none sm:border-solid sm:border-border sm:border-r" // component 3
												: "" // component 4
								}`}
							>
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface text-primary-light">
									<Icon size={25} />
								</div>

								<div>
									<h2 className="font-semibold text-foreground">
										{item.title}
									</h2>

									<p className="mt-1 text-sm leading-6 text-muted">
										{item.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
