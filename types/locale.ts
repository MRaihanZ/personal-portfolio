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

export type ContactSocialIcon = "github" | "linkedin";

export interface ContactSocialLinkData {
	name: string;
	username: string;
	href: string;
	icon: ContactSocialIcon;
}

export interface ContactSectionData {
	availabilityBadge: string;
	headingPrefix: string;
	headingHighlight: string;
	description: string;
	emailCta: {
		label: string;
		email: string;
	};
	dividerLabel: string;
	socialLinks: ContactSocialLinkData[];
	footerTagline: string;
}

export interface EducationItemData {
	institution: string;
	degree: string;
	period: string;
	location: string;
	description: string;
	type: string;
}

export interface ExperienceItemData {
	company: string;
	role: string;
	period: string;
	employmentType: string;
	location: string;
	description: string;
	responsibilities: string[];
}

export interface TrainingItemData {
	title: string;
	institution: string;
	period: string;
}

export interface ExperienceSectionData {
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	intro: string;
	educationSection: {
		title: string;
		subtitle: string;
		items: EducationItemData[];
	};
	experienceSection: {
		title: string;
		subtitle: string;
		contributionsHeading: string;
		items: ExperienceItemData[];
	};
	trainingSection: {
		title: string;
		subtitle: string;
		items: TrainingItemData[];
	};
}

export interface LocaleData {
	about: AboutSectionData;
	contact: ContactSectionData;
	experience: ExperienceSectionData;
}
