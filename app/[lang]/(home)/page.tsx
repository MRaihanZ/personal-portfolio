import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { connection } from "next/server";

import { getLocaleData, isSupportedLocale } from "@/app/lib/locales";
import { getCachedProjects } from "@/app/lib/projects";
import type {
	ImageCarouselLabelsData,
	ProjectModalLabelsData,
	ProjectsSectionData,
	SupportedLocale,
} from "@/types/locale";
import type { Project } from "@/types/project";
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
	cacheLife({
		stale: 1800, // 30 minutes (match page client stale time)
		revalidate: 86400, // 1 day
		expire: 604800, // 1 week
	});
	return new Date().getFullYear();
}

interface ProjectsSectionProps {
	locale: SupportedLocale;
	data: ProjectsSectionData;
	modalLabels: ProjectModalLabelsData;
	carouselLabels: ImageCarouselLabelsData;
}

async function ProjectsSection({
	locale,
	data,
	modalLabels,
	carouselLabels,
}: ProjectsSectionProps) {
	await connection();

	let projects: Project[] = [];
	try {
		projects = await getCachedProjects(locale);
	} catch (error) {
		console.error("Failed to load projects from database:", error);
	}

	return (
		<Projects
			projects={projects}
			data={data}
			modalLabels={modalLabels}
			carouselLabels={carouselLabels}
		/>
	);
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
					<ProjectsSection
						locale={currentLang}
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
