import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export interface Project {
	number: string;
	name: string;
	category: string;
	shortDescription: string;
	description: string;
	overview: string;
	status: string;
	statusColor: string;
	icon: LucideIcon;
	role: string;
	duration: string;
	type: string;
	keyFeatures?: {
		icon: IconType;
		title: string;
		description: string;
	}[];
	technologies: {
		category: string;
		data: {
			name: string;
			icon: IconType;
		}[];
	}[];
	preview: string;
	images?: {
		src: string;
		alt: string;
	}[];
	systemArchitecture?: {
		src: string;
		alt: string;
	};
	href: null;
	github: {
		type: string;
		repository: {
			title: string;
			link: string;
		}[];
	};
}
