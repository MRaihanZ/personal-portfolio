import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export type InfoCardProps =
	| {
			icon?: IconType;
			title?: string;
			contentType: "text";
			content: string;
	  }
	| {
			icon?: IconType;
			title?: string;
			contentType: "component";
			content: ReactNode;
	  };

export default function InfoCard({
	icon: Icon,
	title,
	contentType,
	content,
}: InfoCardProps) {
	const hasHeader = Boolean(Icon || title);

	return (
		<div className="h-full w-full rounded-xl border border-border bg-background-secondary/70 p-4 transition-colors hover:border-primary/40">
			{hasHeader && (
				<div className="flex flex-wrap items-center gap-2.5">
					{Icon && <Icon className="size-5 shrink-0 text-primary-light" />}
					{title && (
						<h4 className="text-sm font-semibold text-foreground">{title}</h4>
					)}
				</div>
			)}

			{contentType === "text" ? (
				<p
					className={`${hasHeader ? "mt-2.5 " : ""}text-xs leading-relaxed text-muted`}
				>
					{content}
				</p>
			) : (
				<div className={hasHeader ? "mt-3" : ""}>{content}</div>
			)}
		</div>
	);
}
