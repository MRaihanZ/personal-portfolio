import { lang } from "next/root-params";
import {
	DEFAULT_LOCALE,
	getLocaleData,
	isSupportedLocale,
} from "@/app/lib/locales";
import NotFoundView from "@/app/_components/notFoundView";

export default async function LangNotFound() {
	const currentLang = await lang();
	const locale = isSupportedLocale(currentLang) ? currentLang : DEFAULT_LOCALE;
	const { notFound: notFoundData } = await getLocaleData(locale);

	return <NotFoundView data={notFoundData} fallbackHref={`/${locale}`} />;
}
