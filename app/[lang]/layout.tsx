import type { Metadata } from "next";
import { lang } from "next/root-params";
import {
	DEFAULT_LOCALE,
	getLocaleData,
	isSupportedLocale,
	SUPPORTED_LOCALES,
} from "@/app/lib/locales";
import "../globals.css";

const SITE_URL = "https://mraihanz.my.id";

export function generateStaticParams() {
	return SUPPORTED_LOCALES.map((locale) => ({ lang: locale }));
}

export async function generateMetadata(): Promise<Metadata> {
	const currentLang = await lang();

	if (!isSupportedLocale(currentLang)) {
		const { notFound: notFoundData } = await getLocaleData(DEFAULT_LOCALE);

		return {
			title: notFoundData.metadata.title,
			description: notFoundData.metadata.description,
		};
	}

	const { metadata } = await getLocaleData(currentLang);
	const alternateLocale = currentLang === "en" ? "id_ID" : "en_US";

	return {
		metadataBase: new URL(SITE_URL),
		title: {
			default: metadata.title,
			template: metadata.titleTemplate,
		},
		description: metadata.description,
		applicationName: metadata.applicationName,
		alternates: {
			canonical: `${SITE_URL}/${currentLang}`,
			languages: {
				en: `${SITE_URL}/en`,
				id: `${SITE_URL}/id`,
				"x-default": `${SITE_URL}/${DEFAULT_LOCALE}`,
			},
		},
		openGraph: {
			title: metadata.openGraph.title,
			description: metadata.openGraph.description,
			url: `${SITE_URL}/${currentLang}`,
			locale: metadata.openGraph.locale,
			alternateLocale: [alternateLocale],
			type: "website",
		},
	};
}

export default async function RootLayout({
	children,
}: LayoutProps<"/[lang]">) {
	const currentLang = await lang();
	const htmlLang = isSupportedLocale(currentLang)
		? currentLang
		: DEFAULT_LOCALE;

	return (
		<html
			lang={htmlLang}
			data-scroll-behavior="smooth"
			className="h-full antialiased"
		>
			<body>{children}</body>
		</html>
	);
}
