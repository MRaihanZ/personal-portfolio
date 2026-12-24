import "server-only";
import { cacheLife } from "next/cache";
import type { LocaleData, SupportedLocale } from "@/types/locale";

export const SUPPORTED_LOCALES = [
	"en",
	"id",
] as const satisfies readonly SupportedLocale[];

export const DEFAULT_LOCALE: SupportedLocale = "en";

const dictionaries: Record<SupportedLocale, () => Promise<LocaleData>> = {
	en: () =>
		import("@/data/locales/en.json").then(
			(module) => module.default as LocaleData,
		),
	id: () =>
		import("@/data/locales/id.json").then(
			(module) => module.default as LocaleData,
		),
};

export function isSupportedLocale(value: string): value is SupportedLocale {
	return value in dictionaries;
}

export async function getLocaleData(
	locale: SupportedLocale,
): Promise<LocaleData> {
	"use cache";
	cacheLife({
		stale: 1800, // 30 minutes
		revalidate: 3600, // 1 hour
		expire: 86400, // 24 hours
	});

	return dictionaries[locale]();
}
