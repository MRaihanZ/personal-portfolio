import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "@/app/lib/locales";

const SITE_URL = "https://mraihanz.my.id";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	"use cache";
	cacheLife("max");

	const lastModified = new Date();
	const languageAlternates = {
		...Object.fromEntries(
			SUPPORTED_LOCALES.map((lang) => [lang, `${SITE_URL}/${lang}`]),
		),
		"x-default": `${SITE_URL}/${DEFAULT_LOCALE}`,
	};

	return SUPPORTED_LOCALES.map((lang) => ({
		url: `${SITE_URL}/${lang}`,
		lastModified,
		changeFrequency: "monthly",
		priority: 1,
		alternates: {
			languages: languageAlternates,
		},
	}));
}
