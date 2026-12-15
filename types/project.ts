import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export interface Project {
	number: string;
	name: string;
	category: string;
	shortDescription: string;
	description: string;
	status: "Completed" | "In Development";
	statusColor: "success" | "warning";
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

	href: string | null;

	github: {
		type: "monorepo" | "polyrepo";
		repository: {
			title: string;
			link: string;
		}[];
	};
}
