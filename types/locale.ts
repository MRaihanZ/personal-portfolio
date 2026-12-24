import type { ProjectTechCategoryKey } from "@/types/project";

export type SupportedLocale = "en" | "id";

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

export type SocialIcon = "github" | "linkedin";

export interface ContactSocialLinkData {
	name: string;
	username: string;
	href: string;
	icon: SocialIcon;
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

export type HeroTechIcon = "go" | "react" | "nextjs" | "postgresql" | "docker";

export type HeroExpertiseIcon = "laptop" | "server" | "box" | "gauge";

export interface HeroTechnologyData {
	name: string;
	icon: HeroTechIcon;
}

export interface HeroExpertiseData {
	title: string;
	description: string;
	icon: HeroExpertiseIcon;
}

export interface HeroSectionData {
	availabilityBadge: string;
	headingPrefix: string;
	headingHighlight: string;
	description: string;
	technologies: HeroTechnologyData[];
	cta: {
		projectsLabel: string;
		cvLabel: string;
		cvHref: string;
	};
	image: {
		src: string;
		alt: string;
	};
	statusCard: {
		title: string;
		subtitle: string;
	};
	expertise: HeroExpertiseData[];
}

export interface ImageCarouselLabelsData {
	previewAltLabel: string;
	previousImageAriaLabel: string;
	nextImageAriaLabel: string;
	emptyTitleSuffix: string;
	emptySubtitle: string;
	goToSlideAriaLabelPrefix: string;
}

export interface ProjectModalLabelsData {
	closeAriaLabel: string;
	githubRepoAriaLabelSuffix: string;
	liveDemoLabel: string;
	liveDemoAriaLabelPrefix: string;
	liveDemoAriaLabelSuffix: string;
	overviewHeading: string;
	metadata: {
		role: string;
		duration: string;
		type: string;
		repository: string;
		emptyValue: string;
	};
	keyFeaturesHeading: string;
	emptyKeyFeatures: string;
	techStackHeading: string;
	emptyTechStack: string;
	techCategories: Record<ProjectTechCategoryKey, string>;
	systemArchitectureHeading: string;
	systemArchitectureAltSuffix: string;
}

export interface ProjectsSectionData {
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	intro: string;
	projectBadgePrefix: string;
	viewDetailsLabel: string;
	viewDetailsAriaLabelPrefix: string;
	viewDetailsAriaLabelSuffix: string;
	emptyProjects: string;
	ctaLabel: string;
}

export type SkillCategoryIcon = "code2" | "server" | "database" | "workflow";

export type SkillItemIcon =
	| "html5"
	| "css3"
	| "javascript"
	| "typescript"
	| "react"
	| "nextjs"
	| "tailwindcss"
	| "bootstrap"
	| "go"
	| "php"
	| "laravel"
	| "restApi"
	| "postgresql"
	| "redis"
	| "sqlite"
	| "mariadb"
	| "docker"
	| "nginx"
	| "linux"
	| "git"
	| "github"
	| "vite";

export interface SkillItemData {
	name: string;
	icon: SkillItemIcon;
}

export interface SkillCategoryData {
	title: string;
	description: string;
	icon: SkillCategoryIcon;
	skills: SkillItemData[];
}

export interface SkillsSectionData {
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	intro: string;
	categories: SkillCategoryData[];
	learningBanner: {
		title: string;
		description: string;
		badge: string;
	};
}

export type AiWorkflowIconTone = "primary" | "success" | "blue";

export type AiWorkflowBenefitIcon = "shieldCheck" | "target" | "layers" | "zap";

export type AiWorkflowApproachIcon = "users" | "code2";

export type AiWorkflowStepIcon =
	| "terminal"
	| "code2"
	| "gitBranch"
	| "refreshCw"
	| "fileText"
	| "layers"
	| "search"
	| "flaskConical"
	| "github";

export interface AiWorkflowBenefitData {
	icon: AiWorkflowBenefitIcon;
	iconTone: AiWorkflowIconTone;
	title: string;
	description: string;
}

export interface AiWorkflowStepData {
	title?: string;
	description: string;
	icon: AiWorkflowStepIcon;
}

export interface AiWorkflowApproachData {
	icon: AiWorkflowApproachIcon;
	title: string;
	description: string;
	badge: string;
	steps: AiWorkflowStepData[];
}

export interface AiWorkflowSectionData {
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	intro: string;
	quote: string;
	approaches: AiWorkflowApproachData[];
	benefitsHeading: string;
	benefits: AiWorkflowBenefitData[];
}

export interface MetadataSectionData {
	title: string;
	titleTemplate: string;
	description: string;
	applicationName: string;
	openGraph: {
		title: string;
		description: string;
		locale: string;
	};
}

export interface NotFoundSectionData {
	metadata: {
		title: string;
		description: string;
	};
	code: string;
	eyebrow: string;
	headingPrefix: string;
	headingHighlight: string;
	description: string;
	backButtonLabel: string;
	footerTagline: string;
}

export interface NavbarLinkData {
	name: string;
	href: string;
}

export interface SocialLinkData {
	name: string;
	href: string;
	icon: SocialIcon;
}

export interface LanguageSwitcherOptionData {
	code: SupportedLocale;
	label: string;
	name: string;
}

export interface LanguageSwitcherData {
	ariaLabel: string;
	options: LanguageSwitcherOptionData[];
}

export interface NavbarSectionData {
	brandName: string;
	logoAriaLabel: string;
	mainNavAriaLabel: string;
	mobileNavAriaLabel: string;
	navigation: NavbarLinkData[];
	languageSwitcher: LanguageSwitcherData;
	mobileMenuAriaLabel: {
		open: string;
		close: string;
	};
}

export type FooterNavIcon =
	| "house"
	| "user"
	| "codeXml"
	| "layers"
	| "briefcaseBusiness"
	| "mail";

export interface FooterNavLinkData {
	name: string;
	href: string;
	icon: FooterNavIcon;
}

export interface FooterProjectLinkData {
	name: string;
	href: string;
}

export interface FooterResourceLinkData {
	name: string;
	href: string;
	icon: FooterNavIcon;
	navIndex: number;
}

export interface FooterSectionData {
	brand: {
		name: string;
		description: string;
	};
	socialLinks: SocialLinkData[];
	email: {
		address: string;
		ariaLabel: string;
	};
	navigationSection: {
		title: string;
		links: FooterNavLinkData[];
	};
	projectsSection: {
		title: string;
		links: FooterProjectLinkData[];
		exploreLink: {
			label: string;
			href: string;
		};
	};
	resourcesSection: {
		title: string;
		links: FooterResourceLinkData[];
	};
	connectCard: {
		title: string;
		description: string;
		ctaLabel: string;
	};
	bottom: {
		rightsReserved: string;
		builtWithPrefix: string;
		builtWithTech: string;
	};
}

export interface LocaleData {
	metadata: MetadataSectionData;
	navbar: NavbarSectionData;
	about: AboutSectionData;
	aiWorkflow: AiWorkflowSectionData;
	contact: ContactSectionData;
	experience: ExperienceSectionData;
	footer: FooterSectionData;
	hero: HeroSectionData;
	imageCarousel: ImageCarouselLabelsData;
	notFound: NotFoundSectionData;
	projectModal: ProjectModalLabelsData;
	projects: ProjectsSectionData;
	skills: SkillsSectionData;
}
