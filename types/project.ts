export type ProjectStatusColor = "success" | "warning" | "error" | "info";

export type ProjectTechCategoryKey =
	| "frontend"
	| "backend"
	| "database"
	| "devops"
	| "other";

export type ProjectGithubRepoType = "monorepo" | "polyrepo";

export interface ProjectFeature {
	iconKey: string;
	title: string;
	description: string;
}

export interface ProjectTechnology {
	name: string;
	iconKey: string;
}

export interface ProjectTechnologyGroup {
	categoryKey: ProjectTechCategoryKey;
	data: ProjectTechnology[];
}

export interface ProjectImage {
	src: string;
	alt: string;
}

export interface ProjectGithubRepository {
	title: string;
	link: string;
}

export interface ProjectGithub {
	type: ProjectGithubRepoType;
	repository: ProjectGithubRepository[];
}

export interface Project {
	slug: string;
	number: string;
	name: string;
	category: string;
	shortDescription: string;
	description: string;
	overview: string;
	status: string;
	statusColor: ProjectStatusColor;
	iconKey: string;
	role: string;
	duration: string;
	type: string;
	keyFeatures?: ProjectFeature[];
	technologies: ProjectTechnologyGroup[];
	preview: string;
	images?: ProjectImage[];
	systemArchitecture?: ProjectImage;
	href: string | null;
	github?: ProjectGithub;
}
