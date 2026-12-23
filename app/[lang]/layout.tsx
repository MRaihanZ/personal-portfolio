import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
	DEFAULT_LOCALE,
	getLocaleData,
	isSupportedLocale,
	SUPPORTED_LOCALES,
} from "@/app/lib/locales";

const SITE_URL = "https://mraihanz.my.id";

export function generateStaticParams() {
	return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
	params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
	const { lang } = await params;

	if (!isSupportedLocale(lang)) {
		return {};
	}

	const { metadata } = await getLocaleData(lang);
	const alternateLocale = lang === "en" ? "id_ID" : "en_US";

	return {
		title: {
			default: metadata.title,
			template: metadata.titleTemplate,
		},
		description: metadata.description,
		applicationName: metadata.applicationName,
		alternates: {
			canonical: `${SITE_URL}/${lang}`,
			languages: {
				en: `${SITE_URL}/en`,
				id: `${SITE_URL}/id`,
				"x-default": `${SITE_URL}/${DEFAULT_LOCALE}`,
			},
		},
		openGraph: {
			title: metadata.openGraph.title,
			description: metadata.openGraph.description,
			url: `${SITE_URL}/${lang}`,
			locale: metadata.openGraph.locale,
			alternateLocale: [alternateLocale],
			type: "website",
		},
	};
}

export default async function LangLayout({
	children,
	params,
}: LayoutProps<"/[lang]">) {
	const { lang } = await params;

	if (!isSupportedLocale(lang)) {
		notFound();
	}

	return <>{children}</>;
}
