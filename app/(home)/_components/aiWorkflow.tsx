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
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import WorkflowCard, { type WorkflowStep } from "./workflowCard";
import InfoCard, { type InfoCardIconTone } from "./infoCard";

interface Benefit {
	icon: typeof Users;
	iconTone: InfoCardIconTone;
	title: string;
	description: string;
}

const benefits: Benefit[] = [
	{
		icon: ShieldCheck,
		iconTone: "success",
		title: "Higher Code Quality",
		description: "Always reviewed, tested, and aligned with the plan.",
	},
	{
		icon: Target,
		iconTone: "primary",
		title: "More Focused",
		description: "Clear goals and smaller scopes reduce mistakes.",
	},
	{
		icon: Layers,
		iconTone: "blue",
		title: "Easier to Maintain",
		description: "Incremental changes and clean commit history.",
	},
	{
		icon: Zap,
		iconTone: "primary",
		title: "More Productive",
		description: "Leverage AI's speed while keeping control and context.",
	},
];

interface Approach {
	icon: typeof Users;
	title: string;
	description: string;
	badge: string;
	steps: WorkflowStep[];
}

const approaches: Approach[] = [
	{
		icon: Users,
		title: "Typical Approach",
		description: "A common, simpler way many developers use AI.",
		badge: "Others",
		steps: [
			{
				title: "Prompt",
				description:
					"'Create features A, B, and C, then commit and push the code to GitHub.'",
				icon: Terminal,
			},
			{
				title: "Code with AI",
				description: "AI generates and executes the code.",
				icon: Code2,
			},
			{
				title: "Commit",
				description: "AI Commit the code and push to GitHub.",
				icon: GitBranch,
			},
			{
				title: "Repeat",
				description: "Repeat for the next features.",
				icon: RefreshCw,
			},
		],
	},
	{
		icon: Code2,
		title: "My Approach",
		description: "A more structured and iterative workflow for better results.",
		badge: "My Workflow",
		steps: [
			{
				title: "Plan",
				description: "Define goals, scope, and requirements.",
				icon: FileText,
			},
			{
				title: "Break Down",
				description: "Split into smaller, focused tasks/features.",
				icon: Layers,
			},
			{
				title: "Code with AI",
				description: "Generate code for one small task at a time.",
				icon: Code2,
			},
			{
				title: "Review",
				description: "Check, refactor, and ensure it fits the plan.",
				icon: Search,
			},
			{
				title: "Test",
				description: "Run the app and write/update tests to verify.",
				icon: FlaskConical,
			},
			{
				title: "Commit",
				description: "Commit with a clear and meaningful message.",
				icon: GitBranch,
			},
			{
				title: "Push",
				description: "Push to GitHub and keep the history clean.",
				icon: SiGithub,
			},
			{
				title: "Repeat",
				description: "Repeat for the next features.",
				icon: RefreshCw,
			},
		],
	},
];

export default function AiWorkflow() {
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
							AI DEVELOPMENT WORKFLOW
						</span>
					</div>

					<h2
						id="ai-workflow-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						My Development Workflow{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							with AI
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						How I leverage AI agents in my development process — with a more
						structured, iterative, and quality-focused workflow.
					</p>

					<p className="mt-3 max-w-2xl border-l-2 border-primary-light pl-4 text-sm leading-7 text-foreground-secondary">
						AI is part of my development toolkit, but engineering decisions,
						code quality, and final validation remain my responsibility.
					</p>
				</div>

				{/* Approaches Comparison */}
				<div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
					{approaches.map((approach) => {
						const ApproachIcon = approach.icon;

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
											step={step}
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
							Why This Works for Me
						</h3>
					</div>

					<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{benefits.map((benefit) => (
							<InfoCard
								key={benefit.title}
								layout="horizontal"
								iconTone={benefit.iconTone}
								icon={benefit.icon}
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
