"use client";

import Link from "next/link";
import {
	Code2,
	Mail,
	House,
	User,
	Layers,
	BriefcaseBusiness,
	CodeXml,
	Heart,
	ArrowUpRight,
	type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import activeNavbarIndex from "@/app/lib/activeNavbarIndex";
import enLocale from "@/data/locales/en.json";
import type {
	FooterNavIcon,
	FooterSectionData,
	LocaleData,
	SocialIcon,
} from "@/types/locale";

const currentYear = new Date().getFullYear();

const footerNavIcons: Record<FooterNavIcon, LucideIcon> = {
	house: House,
	user: User,
	codeXml: CodeXml,
	layers: Layers,
	briefcaseBusiness: BriefcaseBusiness,
	mail: Mail,
};

const socialIcons: Record<SocialIcon, IconType> = {
	github: SiGithub,
	linkedin: FaLinkedin,
};

const defaultFooterData: FooterSectionData = (enLocale as LocaleData).footer;

interface FooterProps {
	data?: FooterSectionData;
}

export default function Footer({ data = defaultFooterData }: FooterProps) {
	return (
		<footer className="relative overflow-hidden border-t border-border bg-background-secondary">
			{/* Decorative Background */}
			<div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-96 rounded-full bg-primary/10 blur-[100px]" />

			<div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-8">
				{/* Footer Main Content */}
				<div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-10">
					{/* Brand Information */}
					<div className="flex flex-col lg:max-w-xs">
						<Link
							href="#home"
							className="flex w-fit items-center gap-2 text-2xl font-bold tracking-tight"
							onClick={() => activeNavbarIndex(0)}
						>
							<Code2
								size={32}
								strokeWidth={2.5}
								className="text-primary-light"
							/>

							<span>{data.brand.name}</span>
						</Link>

						<p className="mt-5 text-sm leading-7 text-muted">
							{data.brand.description}
						</p>

						{/* Social Links */}
						<div className="mt-6 flex items-center gap-3">
							{data.socialLinks.map((social) => {
								const Icon = socialIcons[social.icon];

								return (
									<Link
										key={social.name}
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={social.name}
										className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-foreground-secondary transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary-light"
									>
										<Icon size={21} />
									</Link>
								);
							})}

							<Link
								href={`mailto:${data.email.address}`}
								aria-label={data.email.ariaLabel}
								className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-foreground-secondary transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary-light"
							>
								<Mail size={21} />
							</Link>
						</div>
					</div>

					{/* Footer Navigation */}
					<div className="flex flex-wrap gap-10 sm:gap-16 lg:gap-14">
						{/* Navigation */}
						<div className="min-w-32">
							<h3 className="mb-6 text-base font-bold text-foreground">
								{data.navigationSection.title}
							</h3>

							<ul className="flex flex-col gap-4">
								{data.navigationSection.links.map((item, index) => {
									const Icon = footerNavIcons[item.icon];

									return (
										<li key={item.href}>
											<Link
												href={item.href}
												onClick={() => activeNavbarIndex(index)}
												className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary-light"
											>
												<Icon size={18} />
												{item.name}
											</Link>
										</li>
									);
								})}
							</ul>
						</div>

						{/* Projects */}
						<div className="min-w-32">
							<h3 className="mb-6 text-base font-bold text-foreground">
								{data.projectsSection.title}
							</h3>

							<ul className="flex flex-col gap-4">
								{data.projectsSection.links.map((item) => (
									<li key={item.name}>
										<Link
											href={item.href}
											onClick={() => activeNavbarIndex(3)}
											className="text-sm text-muted transition-colors hover:text-primary-light"
										>
											{item.name}
										</Link>
									</li>
								))}
							</ul>

							<Link
								href={data.projectsSection.exploreLink.href}
								onClick={() => activeNavbarIndex(3)}
								className="mt-5 flex items-center gap-2 text-sm font-medium text-primary-light transition-colors hover:text-primary-hover"
							>
								{data.projectsSection.exploreLink.label}
								<ArrowUpRight size={16} />
							</Link>
						</div>

						{/* Resources */}
						<div className="min-w-32">
							<h3 className="mb-6 text-base font-bold text-foreground">
								{data.resourcesSection.title}
							</h3>

							<ul className="flex flex-col gap-4">
								{data.resourcesSection.links.map((item) => {
									const Icon = footerNavIcons[item.icon];

									return (
										<li key={item.href}>
											<Link
												href={item.href}
												onClick={() => activeNavbarIndex(item.navIndex)}
												className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary-light"
											>
												<Icon size={18} />
												{item.name}
											</Link>
										</li>
									);
								})}
							</ul>
						</div>
					</div>

					{/* Contact Card */}
					<div className="h-fit rounded-2xl border border-border bg-surface p-6 lg:max-w-xs">
						<div className="flex items-start gap-4">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-light">
								<Mail size={24} />
							</div>

							<div>
								<h3 className="font-bold text-foreground">
									{data.connectCard.title}
								</h3>

								<p className="mt-2 text-sm leading-6 text-muted">
									{data.connectCard.description}
								</p>
							</div>
						</div>

						<Link
							href={`mailto:${data.email.address}`}
							className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20"
						>
							{data.connectCard.ctaLabel}
							<ArrowUpRight size={17} />
						</Link>
					</div>
				</div>

				{/* Footer Bottom */}
				<div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-muted">
						© {currentYear} {data.brand.name}. {data.bottom.rightsReserved}
					</p>

					<p className="flex items-center gap-2 text-sm text-muted">
						{data.bottom.builtWithPrefix}
						<span className="font-medium text-primary-light">
							{data.bottom.builtWithTech}
						</span>
						<Heart size={18} className="text-primary-light" />
					</p>
				</div>
			</div>
		</footer>
	);
}
