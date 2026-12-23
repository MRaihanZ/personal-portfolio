import {
	BarChart3,
	Code2,
	FileText,
	FlaskConical,
	GitBranch,
	Layers,
	RefreshCw,
	Search,
	ShieldCheck,
	Target,
	Terminal,
	Users,
	Zap,
	type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import { SiGithub } from "react-icons/si";
import enLocale from "@/data/locales/en.json";
import type {
	AiWorkflowApproachIcon,
	AiWorkflowBenefitIcon,
	AiWorkflowSectionData,
	AiWorkflowStepIcon,
	LocaleData,
} from "@/types/locale";
import WorkflowCard from "./workflowCard";
import InfoCard from "./infoCard";

const approachIcons: Record<AiWorkflowApproachIcon, LucideIcon> = {
	users: Users,
	code2: Code2,
};

const stepIcons: Record<AiWorkflowStepIcon, IconType> = {
	terminal: Terminal,
	code2: Code2,
	gitBranch: GitBranch,
	refreshCw: RefreshCw,
	fileText: FileText,
	layers: Layers,
	search: Search,
	flaskConical: FlaskConical,
	github: SiGithub,
};

const benefitIcons: Record<AiWorkflowBenefitIcon, LucideIcon> = {
	shieldCheck: ShieldCheck,
	target: Target,
	layers: Layers,
	zap: Zap,
};

const defaultAiWorkflowData: AiWorkflowSectionData = (enLocale as LocaleData)
	.aiWorkflow;

interface AiWorkflowProps {
	data?: AiWorkflowSectionData;
}

export default function AiWorkflow({
	data = defaultAiWorkflowData,
}: AiWorkflowProps) {
	return (
		<section
			id="ai-workflow"
			aria-labelledby="ai-workflow-heading"
			className="relative overflow-hidden"
		>
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="h-px w-full bg-linear-to-r from-transparent via-border to-transparent" />
			</div>
			<div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

			<div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
				{/* Section Heading */}
				<div className="mb-14 flex flex-col items-start">
					<div className="mb-4 flex items-center gap-3">
						<span className="h-0.5 w-8 bg-primary-light" />

						<span className="text-sm font-semibold tracking-[0.2em] text-primary-light">
							{data.eyebrow}
						</span>
					</div>

					<h2
						id="ai-workflow-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						{data.headingPrefix}{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							{data.headingHighlight}
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						{data.intro}
					</p>

					<p className="mt-3 max-w-2xl border-l-2 border-primary-light pl-4 text-sm leading-7 text-foreground-secondary">
						{data.quote}
					</p>
				</div>

				{/* Approaches Comparison */}
				<div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
					{data.approaches.map((approach) => {
						const ApproachIcon = approachIcons[approach.icon];

						return (
							<div key={approach.title} className="flex flex-col">
								{/* Approach Header */}
								<div className="flex items-start gap-4">
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary-light">
										<ApproachIcon size={27} strokeWidth={1.75} />
									</div>

									<div>
										<div className="flex flex-wrap items-center gap-2.5">
											<h3 className="text-xl font-bold text-foreground">
												{approach.title}
											</h3>

											<span className="inline-flex rounded-full border border-primary/30 bg-primary/15 px-3 py-0.5 text-xs font-semibold text-primary-light">
												{approach.badge}
											</span>
										</div>

										<p className="mt-1 text-sm text-muted">
											{approach.description}
										</p>
									</div>
								</div>

								{/* Step-by-Step Cards */}
								<ol className="mt-6 flex flex-col gap-3.5">
									{approach.steps.map((step, index) => (
										<WorkflowCard
											key={`${step.title ?? step.description}-${index}`}
											stepNumber={index + 1}
											step={{
												title: step.title,
												description: step.description,
												icon: stepIcons[step.icon],
											}}
										/>
									))}
								</ol>
							</div>
						);
					})}
				</div>

				{/* Why This Works for Me */}
				<div className="mt-16">
					<div className="flex items-center gap-2.5">
						<BarChart3 size={35} className="shrink-0 text-primary-light" />
						<h3 className="text-xl font-bold text-foreground">
							{data.benefitsHeading}
						</h3>
					</div>

					<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{data.benefits.map((benefit) => (
							<InfoCard
								key={benefit.title}
								layout="horizontal"
								iconTone={benefit.iconTone}
								icon={benefitIcons[benefit.icon]}
								title={benefit.title}
								contentType="text"
								content={benefit.description}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
