import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { getLocaleData, isSupportedLocale } from "@/app/lib/locales";
import Navbar from "./_components/navbar";
import Hero from "./_components/hero";
import About from "./_components/about";
import Skills from "./_components/skills";
import Projects from "./_components/projects";
import AiWorkflow from "./_components/aiWorkflow";
import Experience from "./_components/experience";
import Contact from "./_components/contact";
import Footer from "./_components/footer";
import LoadingProjects from "./_components/loadingProjects";

async function getCurrentYear() {
	"use cache";
	cacheLife("days");
	return new Date().getFullYear();
}

export default async function HomePage() {
	const currentLang = await lang();

	if (!isSupportedLocale(currentLang)) {
		notFound();
	}

	const [locale, currentYear] = await Promise.all([
		getLocaleData(currentLang),
		getCurrentYear(),
	]);

	return (
		<>
			{/* client */}
			<Navbar data={locale.navbar} lang={currentLang} />

			<main>
				{/* client */}
				<section id="home">
					<Hero data={locale.hero} />
				</section>
				<section id="about">
					<About data={locale.about} />
				</section>
				<section id="skills">
					<Skills data={locale.skills} />
				</section>
				{/* client */}
				<section id="projects">
					<Suspense fallback={<LoadingProjects />}>
						<Projects
							data={locale.projects}
							modalLabels={locale.projectModal}
							carouselLabels={locale.imageCarousel}
						/>
					</Suspense>
				</section>
				<section id="ai-workflow">
					<AiWorkflow data={locale.aiWorkflow} />
				</section>
				<section id="experience">
					<Experience data={locale.experience} />
				</section>
				<section id="contact">
					<Contact data={locale.contact} />
				</section>
			</main>

			<Footer data={locale.footer} currentYear={currentYear} />
		</>
	);
}
