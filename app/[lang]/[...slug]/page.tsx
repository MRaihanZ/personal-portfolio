import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import {
	DEFAULT_LOCALE,
	getLocaleData,
	isSupportedLocale,
} from "@/app/lib/locales";

export async function generateMetadata(): Promise<Metadata> {
	const currentLang = await lang();
	const locale = isSupportedLocale(currentLang) ? currentLang : DEFAULT_LOCALE;
	const { notFound: notFoundData } = await getLocaleData(locale);

	return {
		title: {
			absolute: notFoundData.metadata.title,
		},
		description: notFoundData.metadata.description,
	};
}

export default function CatchAllNotFoundPage() {
	notFound();
}
