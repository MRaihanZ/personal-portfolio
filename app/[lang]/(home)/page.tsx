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
		<div>
			{/* client */}
			<Navbar data={locale.navbar} lang={currentLang} />

			<main>
				{/* client */}
				<Hero data={locale.hero} />
				<About data={locale.about} />
				<Skills data={locale.skills} />
				{/* client */}
				<Suspense fallback={<LoadingProjects />}>
					<Projects
						data={locale.projects}
						modalLabels={locale.projectModal}
						carouselLabels={locale.imageCarousel}
					/>
				</Suspense>
				<AiWorkflow data={locale.aiWorkflow} />
				<Experience data={locale.experience} />
				<Contact data={locale.contact} />
			</main>

			<Footer data={locale.footer} currentYear={currentYear} />
		</div>
	);
}
