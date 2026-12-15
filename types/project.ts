import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export interface Project {
	number: string;
	name: string;
	category: string;
	shortDescription: string;
	description: string;
	status: string;
	statusColor: string;
	icon: LucideIcon;
	technologies: {
		name: string;
		icon: IconType;
	}[];
	preview: string;
	images?: {
		src: string;
		alt: string;
	}[];
	href: null;
	github: {
		type: string;
		repository: {
			title: string;
			link: string;
		}[];
	};
}
