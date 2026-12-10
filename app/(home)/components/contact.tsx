import Link from "next/link";

import { ArrowUpRight, Mail, Send, Sparkles } from "lucide-react";
import { SiGithub, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

const socialLinks = [
	{
		name: "GitHub",
		username: "@MRaihanZ",
		href: "https://github.com/MRaihanZ",
		icon: SiGithub,
	},
	{
		name: "LinkedIn",
		username: "Muhammad Raihan Zhafran",
		href: "https://linkedin.com/in/muhammad-raihan-zhafran",
		icon: FaLinkedin,
	},
	// {
	// 	name: "YouTube",
	// 	username: "@yourusername",
	// 	href: "https://youtube.com/@yourusername",
	// 	icon: SiYoutube,
	// },
];

export default function Contact() {
	return (
		<section
			id="contact"
			aria-labelledby="contact-heading"
			className="relative overflow-hidden"
		>
			<div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
				{/* Contact Container */}
				<div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-surface">
					{/* Background Decorations */}
					<div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />

					<div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-accent-blue/10 blur-[100px]" />

					<div className="relative flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-20 lg:px-20 lg:py-24">
						{/* Availability Badge */}
						<div className="mb-8 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-2">
							<span className="relative flex h-2.5 w-2.5">
								<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />

								<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
							</span>

							<span className="text-sm font-medium text-success">
								Open to Opportunities
							</span>
						</div>

						{/* Heading */}
						<h2
							id="contact-heading"
							className="max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl"
						>
							Let&apos;s Build Something{" "}
							<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
								Amazing Together
							</span>
						</h2>

						{/* Description */}
						<p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
							Have a project in mind, an interesting opportunity, or just want
							to talk about technology? I&apos;d love to hear from you. Feel
							free to reach out, and let&apos;s connect!
						</p>

						{/* Email CTA */}
						<Link
							href="mailto:mraihanz@protonmail.com"
							className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-primary/30"
						>
							<Send size={19} />
							Get In Touch
							<ArrowUpRight
								size={19}
								className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
							/>
						</Link>

						{/* Divider */}
						<div className="my-12 flex w-full max-w-xl items-center gap-5">
							<span className="h-px flex-1 bg-border" />

							<span className="text-xs font-semibold tracking-widest text-muted">
								OR FIND ME ON
							</span>

							<span className="h-px flex-1 bg-border" />
						</div>

						{/* Social Links */}
						<div className="flex flex-wrap justify-center gap-4">
							{socialLinks.map((social) => {
								const Icon = social.icon;

								return (
									<Link
										key={social.name}
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 px-5 py-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/5"
									>
										<Icon className="size-5 text-foreground-secondary transition-colors group-hover:text-primary-light" />

										<div className="text-left">
											<p className="text-sm font-semibold text-foreground">
												{social.name}
											</p>

											<p className="mt-1 text-xs text-muted">
												{social.username}
											</p>
										</div>

										<ArrowUpRight
											size={16}
											className="ml-2 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-light"
										/>
									</Link>
								);
							})}
						</div>

						{/* Additional Information */}
						<div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted">
							<span className="flex items-center gap-2">
								<Mail size={17} className="text-primary-light" />
								mraihanz@protonmail.com
							</span>

							<span className="flex items-center gap-2">
								<Sparkles size={17} className="text-primary-light" />
								Always Open to Learning
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
