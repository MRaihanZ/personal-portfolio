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
} from "lucide-react";
import { SiGithub, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import activeNavbarIndex from "@/app/lib/activeNavbarIndex";

const currentYear = new Date().getFullYear();

const navigationLinks = [
	{
		name: "Home",
		href: "#home",
		icon: House,
	},
	{
		name: "About",
		href: "#about",
		icon: User,
	},
	{
		name: "Skills",
		href: "#skills",
		icon: CodeXml,
	},
	{
		name: "Projects",
		href: "#projects",
		icon: Layers,
	},
	{
		name: "Experience",
		href: "#experience",
		icon: BriefcaseBusiness,
	},
	{
		name: "Contact",
		href: "#contact",
		icon: Mail,
	},
];

const projectLinks = [
	{
		name: "Subcommerce",
		href: "#projects",
	},
	{
		name: "ApplyLog",
		href: "#projects",
	},
	{
		name: "Personal Portfolio",
		href: "#projects",
	},
];

const resourceLinks = [
	{
		name: "Technical Skills",
		href: "#skills",
		icon: CodeXml,
	},
	{
		name: "Experience",
		href: "#experience",
		icon: BriefcaseBusiness,
	},
	{
		name: "Contact Me",
		href: "#contact",
		icon: Mail,
	},
];

const socialLinks = [
	{
		name: "GitHub",
		href: "https://github.com/MRaihanZ",
		icon: SiGithub,
	},
	{
		name: "LinkedIn",
		href: "https://linkedin.com/in/muhammad-raihan-zhafran",
		icon: FaLinkedin,
	},
	// {
	// 	name: "YouTube",
	// 	href: "https://youtube.com/@yourusername",
	// 	icon: SiYoutube,
	// },
];

export default function Footer() {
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

							<span>MyPortfolio</span>
						</Link>

						<p className="mt-5 text-sm leading-7 text-muted">
							A software developer passionate about building modern web
							applications, exploring technologies, and creating meaningful
							solutions through code.
						</p>

						{/* Social Links */}
						<div className="mt-6 flex items-center gap-3">
							{socialLinks.map((social) => {
								const Icon = social.icon;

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
								href="mailto:mraihanz@protonmail.com"
								aria-label="Send an email"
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
								Navigation
							</h3>

							<ul className="flex flex-col gap-4">
								{navigationLinks.map((item, index) => {
									const Icon = item.icon;

									return (
										<li key={item.name}>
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
								Projects
							</h3>

							<ul className="flex flex-col gap-4">
								{projectLinks.map((item) => (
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
								href="#projects"
								onClick={() => activeNavbarIndex(3)}
								className="mt-5 flex items-center gap-2 text-sm font-medium text-primary-light transition-colors hover:text-primary-hover"
							>
								Explore Projects
								<ArrowUpRight size={16} />
							</Link>
						</div>

						{/* Resources */}
						<div className="min-w-32">
							<h3 className="mb-6 text-base font-bold text-foreground">
								Resources
							</h3>

							<ul className="flex flex-col gap-4">
								{resourceLinks.map((item, index) => {
									const Icon = item.icon;

									return (
										<li key={item.name}>
											<Link
												href={item.href}
												onClick={() =>
													index === 0
														? activeNavbarIndex(2)
														: index === 1
															? activeNavbarIndex(4)
															: activeNavbarIndex(5)
												}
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
									Let&apos;s Connect
								</h3>

								<p className="mt-2 text-sm leading-6 text-muted">
									Have an idea or opportunity in mind? Let&apos;s connect and
									make something meaningful together.
								</p>
							</div>
						</div>

						<Link
							href="mailto:mraihanz@protonmail.com"
							className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20"
						>
							Get In Touch
							<ArrowUpRight size={17} />
						</Link>
					</div>
				</div>

				{/* Footer Bottom */}
				<div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-muted">
						© {currentYear} MyPortfolio. All rights reserved.
					</p>

					<p className="flex items-center gap-2 text-sm text-muted">
						Built with
						<span className="font-medium text-primary-light">
							Next.js, Tailwind CSS, and TypeScript.
						</span>
						<Heart size={18} className="text-primary-light" />
					</p>
				</div>
			</div>
		</footer>
	);
}
