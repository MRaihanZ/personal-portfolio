import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export type InfoCardLayout = "stacked" | "horizontal";
export type InfoCardIconTone = "primary" | "success" | "blue";

interface InfoCardBaseProps {
	icon?: IconType;
	title?: string;
	layout?: InfoCardLayout;
	iconTone?: InfoCardIconTone;
}

export type InfoCardProps =
	| (InfoCardBaseProps & {
			contentType: "text";
			content: string;
	  })
	| (InfoCardBaseProps & {
			contentType: "component";
			content: ReactNode;
	  });

const iconToneClasses: Record<InfoCardIconTone, string> = {
	primary: "border-primary/25 bg-primary/15 text-primary-light",
	success: "border-success/25 bg-success/10 text-success",
	blue: "border-accent-blue/25 bg-accent-blue/15 text-accent-blue",
};

export default function InfoCard({
	icon: Icon,
	title,
	layout = "stacked",
	iconTone = "primary",
	contentType,
	content,
}: InfoCardProps) {
	if (layout === "horizontal") {
		return (
			<div className="flex h-full w-full items-start gap-4 rounded-xl border border-border bg-surface/80 p-5 transition-colors hover:border-primary/40">
				{Icon && (
					<div
						className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconToneClasses[iconTone]}`}
					>
						<Icon className="size-5" aria-hidden="true" />
					</div>
				)}

				<div className="min-w-0 flex-1">
					{title && (
						<h4 className="text-sm font-bold text-foreground">{title}</h4>
					)}

					{contentType === "text" ? (
						<p
							className={`${title ? "mt-1 " : ""}text-xs leading-relaxed text-muted`}
						>
							{content}
						</p>
					) : (
						<div className={title ? "mt-2.5" : ""}>{content}</div>
					)}
				</div>
			</div>
		);
	}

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
