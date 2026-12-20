import type { IconType } from "react-icons";

export interface WorkflowStep {
	title?: string;
	description: string;
	icon: IconType;
}

interface WorkflowCardProps {
	stepNumber: number;
	step: WorkflowStep;
}

export default function WorkflowCard({ stepNumber, step }: WorkflowCardProps) {
	const StepIcon = step.icon;

	return (
		<li className="group relative flex items-center gap-3.5 sm:gap-4">
			{/* Vertical timeline connectors */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -top-3.5 bottom-1/2 left-6 w-px bg-border/70 group-first:-top-6"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 bottom-0 left-6 w-px bg-border/70 group-last:hidden"
			/>

			{/* Step Number (replaces timeline indicator dot, outside the card) */}
			<span className="relative z-10 ml-2.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/35 bg-surface-elevated text-xs font-bold text-primary-light ring-4 ring-background">
				{stepNumber}
			</span>

			{/* Single Step Card */}
			<div className="flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl border border-border bg-surface/80 px-5 py-4 transition-colors hover:border-primary/40">
				<div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
					{step.title && (
						<span className="shrink-0 text-sm font-semibold text-foreground sm:w-28">
							{step.title}
						</span>
					)}

					<p
						className={`text-sm leading-relaxed ${
							step.title ? "text-muted" : "text-foreground-secondary"
						}`}
					>
						{step.description}
					</p>
				</div>

				<StepIcon
					className="size-4 shrink-0 text-foreground-secondary/80 sm:size-5"
					aria-hidden="true"
				/>
			</div>
		</li>
	);
}
