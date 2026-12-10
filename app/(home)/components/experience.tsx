import {
	GraduationCap,
	BriefcaseBusiness,
	CalendarDays,
	MapPin,
	BookOpen,
	ArrowUpRight,
	Code2,
} from "lucide-react";

const education = [
	{
		institution: "Universitas Gunadarma",
		degree: "Bachelor's Degree in Informatics",
		period: "Academic Background",
		location: "Indonesia",
		description:
			"Studied Computer Science with a focus on programming, software engineering, algorithms, database management, and web development. Developed a strong foundation in software development principles and practical application through academic projects.",
		type: "Education",
	},
];

const experiences = [
	{
		company: "Arko Internasional",
		role: "WordPress Developer",
		period: "Professional Experience",
		employmentType: "Freelance",
		location: "Indonesia",
		description:
			"Worked as a freelance web developer, developing a company profile website using WordPress. Customized website themes and implemented layouts and features to meet the company's requirements and design expectations.",
		responsibilities: [
			"Custom WordPress theme development using PHP.",
			"Implementation of website layouts based on UI/UX designs.",
			"Customization of website structures, templates, and features according to business requirements.",
		],
	},
	{
		company: "Kawal RUU Sisdiknas",
		role: "Web Developer",
		period: "Professional Experience",
		employmentType: "Internship",
		location: "Indonesia",
		description:
			"Contributed to the development of an educational news portal using PHP and MySQL. Also participated in managing news content and supporting social media publication to help deliver educational information to a wider audience.",
		responsibilities: [
			"News portal development using PHP and MySQL.",
			"Management and presentation of educational news content.",
			"Creation and management of social media posts and content distribution.",
		],
	},
];

const training = [
	{
		title: "Basic Web Application Development",
		institution: "Universitas Gunadarma",
		period: "May 25 - June 6, 2026",
	},
	{
		title: "Basic Web Application Design",
		institution: "Universitas Gunadarma",
		period: "September 22 - 27, 2025",
	},
];

export default function Experience() {
	return (
		<section
			id="experience"
			aria-labelledby="experience-heading"
			className="relative overflow-hidden bg-background-secondary"
		>
			<div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

			<div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
				{/* Section Heading */}
				<div className="mb-14">
					<div className="mb-4 flex items-center gap-3">
						<span className="h-0.5 w-8 bg-primary-light" />

						<span className="text-sm font-semibold tracking-[0.2em] text-primary-light">
							EXPERIENCE & EDUCATION
						</span>
					</div>

					<h2
						id="experience-heading"
						className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
					>
						My Professional{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							Journey
						</span>
					</h2>

					<p className="mt-5 max-w-2xl text-base leading-8 text-muted">
						My academic background and professional experiences have shaped my
						journey in software development, providing opportunities to apply my
						knowledge and develop practical engineering skills.
					</p>
				</div>

				{/* Education & Experience */}
				<div className="flex flex-col gap-16 lg:flex-row lg:gap-12">
					{/* Education */}
					<div className="flex flex-1 flex-col">
						<div className="mb-8 flex items-center gap-4">
							<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
								<GraduationCap size={26} />
							</div>

							<div>
								<h3 className="text-xl font-bold text-foreground">Education</h3>

								<p className="mt-1 text-sm text-muted">Academic Background</p>
							</div>
						</div>

						<div className="relative ml-2 flex flex-col gap-8 border-l border-border pl-8">
							{education.map((item) => (
								<article
									key={item.institution}
									className="relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
								>
									{/* Timeline Indicator */}
									<span className="absolute -left-10.25 top-7 h-4 w-4 rounded-full border-[3px] border-background-secondary bg-primary-light ring-4 ring-primary/10" />

									<span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary-light">
										{item.type}
									</span>

									<h4 className="mt-4 text-lg font-bold text-foreground">
										{item.institution}
									</h4>

									<p className="mt-2 font-medium text-primary-light">
										{item.degree}
									</p>

									<div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
										<span className="flex items-center gap-2">
											<CalendarDays size={15} />
											{item.period}
										</span>

										<span className="flex items-center gap-2">
											<MapPin size={15} />
											{item.location}
										</span>
									</div>

									<p className="mt-5 text-sm leading-7 text-muted">
										{item.description}
									</p>
								</article>
							))}
						</div>
					</div>

					{/* Professional Experience */}
					<div className="flex flex-1 flex-col">
						<div className="mb-8 flex items-center gap-4">
							<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
								<BriefcaseBusiness size={25} />
							</div>

							<div>
								<h3 className="text-xl font-bold text-foreground">
									Professional Experience
								</h3>

								<p className="mt-1 text-sm text-muted">Work & Contributions</p>
							</div>
						</div>

						<div className="relative ml-2 flex flex-col gap-8 border-l border-border pl-8">
							{experiences.map((item) => (
								<article
									key={item.company}
									className="relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
								>
									{/* Timeline Indicator */}
									<span className="absolute -left-10.25 top-7 h-4 w-4 rounded-full border-[3px] border-background-secondary bg-primary-light ring-4 ring-primary/10" />
									<span className="inline-flex items-center rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
										{item.period}
									</span>
									<h4 className="mt-4 text-lg font-bold text-foreground">
										{item.company}
									</h4>
									<p className="mt-2 font-medium text-primary-light">
										{item.role}
									</p>
									<div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
										<span className="flex items-center gap-2">
											<CalendarDays size={15} />
											{item.period}
										</span>
										<span className="flex items-center gap-2">
											<BriefcaseBusiness size={15} />
											{item.employmentType}
										</span>
										<span className="flex items-center gap-2">
											<MapPin size={15} />
											{item.location}
										</span>
									</div>
									<p className="mt-5 text-sm leading-7 text-muted">
										{item.description}
									</p>
									{/* Responsibilities */}
									<div className="mt-5 border-t border-border pt-5">
										<h5 className="mb-4 text-sm font-semibold text-foreground">
											Key Contributions
										</h5>

										<ul className="flex flex-col gap-3">
											{item.responsibilities.map((responsibility) => (
												<li
													key={responsibility}
													className="flex items-start gap-3 text-sm leading-6 text-muted"
												>
													<ArrowUpRight
														size={17}
														className="mt-1 shrink-0 text-primary-light"
													/>

													{responsibility}
												</li>
											))}
										</ul>
									</div>
								</article>
							))}
						</div>
					</div>
				</div>

				{/* Professional Development */}
				<div className="mt-16 rounded-2xl border border-border bg-surface p-7 sm:p-8">
					<div className="flex items-center gap-4">
						<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
							<BookOpen size={25} />
						</div>

						<div>
							<h3 className="text-xl font-bold text-foreground">
								Professional Development
							</h3>

							<p className="mt-1 text-sm text-muted">
								Training & Additional Learning
							</p>
						</div>
					</div>

					<div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-5">
						{training.map((item) => (
							<article
								key={item.title}
								className="flex min-w-0 flex-1 flex-col rounded-xl border border-border bg-background-secondary p-5 sm:basis-[calc(50%-10px)]"
							>
								<div className="flex items-center gap-3">
									<Code2 size={20} className="shrink-0 text-primary-light" />

									<h4 className="font-semibold text-foreground">
										{item.title}
									</h4>
								</div>

								<p className="mt-4 text-sm text-foreground-secondary">
									{item.institution}
								</p>

								<p className="mt-2 text-xs text-muted">{item.period}</p>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
