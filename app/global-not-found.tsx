import type { Metadata } from "next";
import { DEFAULT_LOCALE } from "@/app/lib/locales";
import enLocale from "@/data/locales/en.json";
import type { LocaleData } from "@/types/locale";
import "./globals.css";
import NotFoundView from "./_components/notFoundView";

const notFoundData = (enLocale as LocaleData).notFound;

export const metadata: Metadata = {
	title: notFoundData.metadata.title,
	description: notFoundData.metadata.description,
};

export default function GlobalNotFound() {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth"
			className="h-full antialiased"
		>
			<body>
				<NotFoundView
					data={notFoundData}
					fallbackHref={`/${DEFAULT_LOCALE}`}
				/>
			</body>
		</html>
	);
}
