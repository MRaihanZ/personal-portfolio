export type SupportedLocale = "en";

export type AboutCardIcon = "graduationCap" | "code2" | "lightbulb";

export interface AboutCardData {
	title: string;
	subtitle: string;
	description: string;
	icon: AboutCardIcon;
}

export interface AboutSectionData {
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	intro: string;
	bioHeading: string;
	paragraphs: string[];
	philosophy: {
		title: string;
		description: string;
	};
	cards: AboutCardData[];
}

export interface LocaleData {
	about: AboutSectionData;
}
