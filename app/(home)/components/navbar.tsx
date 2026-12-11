"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Code2, Send, Menu, X } from "lucide-react";
import { SiGithub, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

const navigation = [
	{ name: "Home", href: "#home" },
	{ name: "About", href: "#about" },
	{ name: "Skills", href: "#skills" },
	{ name: "Projects", href: "#projects" },
	{ name: "Experience", href: "#experience" },
	{ name: "Contact", href: "#contact" },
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

const PATH_INDEX: Record<string, number> = {
	"/": 0,
	"/#home": 0,
	"/#about": 1,
	"/#skills": 2,
	"/#projects": 3,
	"/#experience": 4,
	"/#contact": 5,
};

function getInitialTab(path: string): number {
	const state = PATH_INDEX[path] ?? 0;
	return state;
}

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		const updateActiveIndex = () => {
			const currentLocation = window.location.pathname + window.location.hash;

			setActiveIndex(getInitialTab(currentLocation));
		};

		// Initial state
		updateActiveIndex();
	}, []);

	// listen to navbar-update event from footer
	useEffect(() => {
		const handleNavbarUpdate = (event: Event) => {
			const index = (event as CustomEvent<number>).detail;

			setActiveIndex(index);
		};

		window.addEventListener("navbar-update", handleNavbarUpdate);

		return () => {
			window.removeEventListener("navbar-update", handleNavbarUpdate);
		};
	}, []);

	const activeNavLink =
		activeIndex === 0
			? 0
			: activeIndex === 1
				? 69
				: activeIndex === 2
					? 138
					: activeIndex === 3
						? 202
						: activeIndex === 4
							? 285
							: 387;

	const activeWidthNavLink =
		activeIndex === 0
			? "w-9.5"
			: activeIndex === 1
				? "w-9.5"
				: activeIndex === 2
					? "w-8"
					: activeIndex === 3
						? "w-13"
						: activeIndex === 4
							? "w-17.5"
							: "w-12";

	const closeMenu = () => setIsMenuOpen(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-lg">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
				{/* Logo */}
				<Link
					href="/"
					onClick={() => {
						closeMenu();
						setActiveIndex(0);
					}}
					className="flex items-center gap-2 text-xl font-bold tracking-tight"
					aria-label="Go to homepage"
				>
					<Code2 size={30} strokeWidth={2.5} className="text-primary-light" />

					<span>MyPortfolio</span>
				</Link>

				{/* Desktop Navigation */}
				<nav
					aria-label="Main navigation"
					className="hidden items-center gap-8 md:relative md:flex"
				>
					{/* active link background */}
					<div
						className={`absolute -bottom-3 left-0 h-0.5 transition-transform duration-300 ease-in-out border-b border-b-primary-light ${activeWidthNavLink}`}
						style={{
							transform: `translatex(${activeNavLink}px)`,
						}}
					/>
					{navigation.map((item, index) => (
						<Link
							key={item.name}
							href={item.href}
							onClick={() => setActiveIndex(index)}
							className={`relative text-sm font-medium transition-colors duration-200 border-b border-b-amber-50
                                ${
																	index === activeIndex
																		? "text-foreground"
																		: "text-muted hover:text-primary-light"
																}`}
						>
							{item.name}
						</Link>
					))}
				</nav>

				{/* Desktop Actions */}
				<div className="hidden items-center gap-5 md:flex">
					<div className="flex items-center gap-4">
						{socialLinks.map((social) => {
							const Icon = social.icon;

							return (
								<Link
									key={social.name}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={social.name}
									className="text-foreground-secondary transition-colors duration-200 hover:text-primary-light"
								>
									<Icon size={21} />
								</Link>
							);
						})}
					</div>

					<Link
						href="#contact"
						onClick={() => setActiveIndex(5)}
						className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20"
					>
						<Send size={16} />
						Contact Me
					</Link>
				</div>

				{/* Mobile Menu Button */}
				<button
					type="button"
					onClick={() => setIsMenuOpen((prev) => !prev)}
					aria-label={
						isMenuOpen ? "Close navigation menu" : "Open navigation menu"
					}
					aria-expanded={isMenuOpen}
					aria-controls="mobile-navigation"
					className="rounded-lg p-2 text-foreground transition-colors hover:bg-surface md:hidden"
				>
					{isMenuOpen ? <X size={25} /> : <Menu size={25} />}
				</button>
			</div>

			{/* Mobile Navigation */}
			{isMenuOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-border bg-background px-6 py-5 md:hidden"
				>
					<nav aria-label="Mobile navigation" className="flex flex-col gap-2">
						{navigation.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								onClick={closeMenu}
								className="rounded-lg px-4 py-3 text-sm font-medium text-foreground-secondary transition-colors hover:bg-surface hover:text-primary-light"
							>
								{item.name}
							</Link>
						))}
					</nav>

					{/* Mobile Social Links */}
					<div className="mt-5 flex items-center gap-5 border-t border-border pt-5">
						{socialLinks.map((social) => {
							const Icon = social.icon;

							return (
								<Link
									key={social.name}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={social.name}
									className="text-foreground-secondary transition-colors hover:text-primary-light"
								>
									<Icon size={22} />
								</Link>
							);
						})}
					</div>

					<Link
						href="#contact"
						onClick={closeMenu}
						className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
					>
						<Send size={16} />
						Contact Me
					</Link>
				</div>
			)}
		</header>
	);
}
