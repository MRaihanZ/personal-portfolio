"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Code2, Send, Menu, X } from "lucide-react";
import type { IconType } from "react-icons";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import type {
	NavbarSectionData,
	SocialIcon,
	SupportedLocale,
} from "@/types/locale";

const socialIcons: Record<SocialIcon, IconType> = {
	github: SiGithub,
	linkedin: FaLinkedin,
};

interface NavbarProps {
	data: NavbarSectionData;
	lang: SupportedLocale;
}

export default function Navbar({ data, lang }: NavbarProps) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
	const indicatorRef = useRef<HTMLDivElement | null>(null);
	const hasInitializedIndicatorRef = useRef(false);

	useEffect(() => {
		const updateActiveFromHash = () => {
			const hash = window.location.hash;
			const matchedIndex = data.navigation.findIndex(
				(item) => item.href === hash,
			);

			setActiveIndex(matchedIndex >= 0 ? matchedIndex : 0);
		};

		// Sync initial active tab from URL hash
		updateActiveFromHash();

		window.addEventListener("hashchange", updateActiveFromHash);

		return () => {
			window.removeEventListener("hashchange", updateActiveFromHash);
		};
	}, [data.navigation]);

	// Listen to navbar-update event from hero, projects, and footer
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

	// Keep active underline aligned to the exact link position/width across languages
	useEffect(() => {
		let rafId = 0;

		const updateIndicator = (animate: boolean) => {
			const activeEl = navLinkRefs.current[activeIndex];
			const indicatorEl = indicatorRef.current;

			if (!activeEl || !indicatorEl || activeEl.offsetWidth === 0) return;

			if (animate) {
				indicatorEl.style.transition = "";
			} else {
				indicatorEl.style.transition = "none";
			}

			indicatorEl.style.transform = `translateX(${activeEl.offsetLeft}px)`;
			indicatorEl.style.width = `${activeEl.offsetWidth}px`;
			indicatorEl.style.opacity = "1";

			if (!animate) {
				indicatorEl.getBoundingClientRect();
				cancelAnimationFrame(rafId);
				rafId = requestAnimationFrame(() => {
					indicatorEl.style.transition = "";
					hasInitializedIndicatorRef.current = true;
				});
			}
		};

		updateIndicator(hasInitializedIndicatorRef.current);

		const handleResize = () => updateIndicator(false);
		window.addEventListener("resize", handleResize);

		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener("resize", handleResize);
		};
	}, [activeIndex, data.navigation]);

	const closeMenu = () => setIsMenuOpen(false);
	const contactIndex = data.navigation.findIndex(
		(item) => item.href === data.contactCta.href,
	);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-lg">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
				{/* Logo */}
				<Link
					href={`/${lang}`}
					onClick={() => {
						closeMenu();
						setActiveIndex(0);
					}}
					className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xl font-bold tracking-tight"
					aria-label={data.logoAriaLabel}
				>
					<Code2 size={30} strokeWidth={2.5} className="text-primary-light" />

					<span>{data.brandName}</span>
				</Link>

				{/* Desktop Navigation */}
				<nav
					aria-label={data.mainNavAriaLabel}
					className="hidden items-center lg:relative lg:flex lg:gap-6 xl:gap-8"
				>
					{/* Active link underline */}
					<div
						ref={indicatorRef}
						className="absolute -bottom-3 left-0 h-0.5 border-b border-b-primary-light opacity-0 transition-[transform,width] duration-300 ease-in-out"
					/>
					{data.navigation.map((item, index) => (
						<Link
							key={item.href}
							ref={(el) => {
								navLinkRefs.current[index] = el;
							}}
							href={item.href}
							onClick={() => setActiveIndex(index)}
							aria-current={index === activeIndex ? "location" : undefined}
							className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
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
				<div className="hidden shrink-0 items-center lg:flex lg:gap-4 xl:gap-5">
					<div className="flex items-center gap-4">
						{data.socialLinks.map((social) => {
							const Icon = socialIcons[social.icon];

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
						href={data.contactCta.href}
						onClick={() =>
							setActiveIndex(contactIndex >= 0 ? contactIndex : 5)
						}
						className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20 xl:px-5"
					>
						<Send size={16} />
						{data.contactCta.label}
					</Link>
				</div>

				{/* Mobile Menu Button */}
				<button
					type="button"
					onClick={() => setIsMenuOpen((prev) => !prev)}
					aria-label={
						isMenuOpen
							? data.mobileMenuAriaLabel.close
							: data.mobileMenuAriaLabel.open
					}
					aria-expanded={isMenuOpen}
					aria-controls="mobile-navigation"
					className="rounded-lg p-2 text-foreground transition-colors hover:bg-surface lg:hidden"
				>
					{isMenuOpen ? <X size={25} /> : <Menu size={25} />}
				</button>
			</div>

			{/* Mobile Navigation */}
			{isMenuOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-border bg-background px-6 py-5 lg:hidden"
				>
					<nav
						aria-label={data.mobileNavAriaLabel}
						className="flex flex-col gap-2"
					>
						{data.navigation.map((item, index) => (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => {
									setActiveIndex(index);
									closeMenu();
								}}
								aria-current={index === activeIndex ? "location" : undefined}
								className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
									index === activeIndex
										? "bg-primary/10 text-primary-light"
										: "text-foreground-secondary hover:bg-surface hover:text-primary-light"
								}`}
							>
								{item.name}
							</Link>
						))}
					</nav>

					{/* Mobile Social Links */}
					<div className="mt-5 flex items-center gap-5 border-t border-border pt-5">
						{data.socialLinks.map((social) => {
							const Icon = socialIcons[social.icon];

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
						href={data.contactCta.href}
						onClick={() => {
							setActiveIndex(contactIndex >= 0 ? contactIndex : 5);
							closeMenu();
						}}
						className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
					>
						<Send size={16} />
						{data.contactCta.label}
					</Link>
				</div>
			)}
		</header>
	);
}
