import type { IconType } from "react-icons";

interface TechBadgeProps {
	icon: IconType;
	name: string;
}

export default function TechBadge({ icon: Icon, name }: TechBadgeProps) {
	return (
		<span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground-secondary">
			<Icon className="size-4 shrink-0 text-primary-light" />
			<span>{name}</span>
		</span>
	);
}
