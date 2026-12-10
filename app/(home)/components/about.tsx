import {
	GraduationCap,
	Code2,
	Lightbulb,
	Target,
	ArrowUpRight,
} from "lucide-react";

const aboutCards = [
	{
		title: "Education",
		subtitle: "Academic Background",
		description:
			"Graduated with a degree in Computer Science from Universitas Gunadarma, where I developed my foundation in programming, software development, and computer science fundamentals.",
		icon: GraduationCap,
	},
	{
		title: "Development Interests",
		subtitle: "Areas of Interest",
		description:
			"Interested in full-stack web development, backend engineering, database management, API design, and infrastructure. Always curious about exploring new technologies and development approaches.",
		icon: Code2,
	},
	{
		title: "Problem Solving",
		subtitle: "Development Approach",
		description:
			"I approach problems by understanding their root causes, breaking them into manageable parts, and finding practical solutions. I value simplicity, maintainability, and continuous improvement.",
		icon: Lightbulb,
	},
];

export default function About() {
	return (
		<section
			id="about"
			aria-labelledby="about-heading"
			className="relative overflow-hidden"
		>
			<div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
				{/* Section Header */}
				<div className="mb-14">
					<div className="mb-4 flex items-center gap-3">
						<span className="h-0.5 w-8 bg-primary-light" />

						<span className="text-sm font-semibold tracking-[0.2em] text-primary-light">
							ABOUT ME
						</span>
					</div>

					<h2
						id="about-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						Get to Know{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							Me
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						A software developer passionate about building meaningful
						applications, exploring technologies, and continuously improving my
						engineering skills.
					</p>
				</div>

				{/* About Content */}
				<div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
					{/* About Description */}
					<div className="flex flex-1 flex-col">
						<h3 className="text-2xl font-bold text-foreground">
							A Little About Myself
						</h3>

						<div className="mt-6 flex flex-col gap-5 text-base leading-8 text-foreground-secondary">
							<p>
								I&apos;m a software developer with an academic background in
								Computer Science and a strong interest in web application
								development. I enjoy turning ideas into functional applications
								and understanding how different technologies work together.
							</p>

							<p>
								My development journey has allowed me to explore both frontend
								and backend engineering, from building interactive user
								interfaces to designing REST APIs, managing databases, and
								configuring application servers.
							</p>

							<p>
								Beyond writing code, I enjoy exploring new technologies,
								understanding software architecture, and finding better ways to
								solve engineering problems. I&apos;m particularly interested in
								building applications that are maintainable, efficient, and
								reliable.
							</p>
						</div>

						{/* Personal Approach */}
						<div className="mt-8 flex items-start gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5">
							<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary-light">
								<Target size={23} />
							</div>

							<div>
								<h4 className="font-semibold text-foreground">
									My Development Philosophy
								</h4>

								<p className="mt-2 text-sm leading-7 text-muted">
									I believe good software isn&apos;t just about making things
									work. It&apos;s about writing maintainable code, choosing the
									right tools, and building solutions that remain reliable as
									they grow.
								</p>
							</div>
						</div>
					</div>

					{/* About Information Cards */}
					<div className="flex flex-1 flex-col gap-5">
						{aboutCards.map((card) => {
							const Icon = card.icon;

							return (
								<article
									key={card.title}
									className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated hover:shadow-xl hover:shadow-primary/5"
								>
									<div className="flex items-start gap-5">
										{/* Icon */}
										<div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-light transition-colors group-hover:bg-primary/20">
											<Icon size={27} />
										</div>

										{/* Card Content */}
										<div className="flex-1">
											<div className="flex items-center justify-between gap-3">
												<h3 className="text-lg font-bold text-foreground">
													{card.title}
												</h3>

												<ArrowUpRight
													size={19}
													className="shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-light"
												/>
											</div>

											<p className="mt-1 text-sm font-medium text-primary-light">
												{card.subtitle}
											</p>

											<p className="mt-3 text-sm leading-7 text-muted">
												{card.description}
											</p>
										</div>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
