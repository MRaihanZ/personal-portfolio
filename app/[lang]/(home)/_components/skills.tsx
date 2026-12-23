import {
	Code2,
	Server,
	Database,
	Workflow,
	Terminal,
	type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
	SiHtml5,
	SiCss,
	SiJavascript,
	SiTypescript,
	SiReact,
	SiNextdotjs,
	SiTailwindcss,
	SiBootstrap,
	SiGo,
	SiPhp,
	SiLaravel,
	SiPostgresql,
	SiRedis,
	SiSqlite,
	SiMariadb,
	SiDocker,
	SiNginx,
	SiLinux,
	SiGit,
	SiGithub,
	SiVite,
} from "react-icons/si";
import enLocale from "@/data/locales/en.json";
import type {
	LocaleData,
	SkillCategoryIcon,
	SkillItemIcon,
	SkillsSectionData,
} from "@/types/locale";

const categoryIcons: Record<SkillCategoryIcon, LucideIcon> = {
	code2: Code2,
	server: Server,
	database: Database,
	workflow: Workflow,
};

const skillIcons: Record<SkillItemIcon, IconType> = {
	html5: SiHtml5,
	css3: SiCss,
	javascript: SiJavascript,
	typescript: SiTypescript,
	react: SiReact,
	nextjs: SiNextdotjs,
	tailwindcss: SiTailwindcss,
	bootstrap: SiBootstrap,
	go: SiGo,
	php: SiPhp,
	laravel: SiLaravel,
	restApi: Terminal,
	postgresql: SiPostgresql,
	redis: SiRedis,
	sqlite: SiSqlite,
	mariadb: SiMariadb,
	docker: SiDocker,
	nginx: SiNginx,
	linux: SiLinux,
	git: SiGit,
	github: SiGithub,
	vite: SiVite,
};

const defaultSkillsData: SkillsSectionData = (enLocale as LocaleData).skills;

interface SkillsProps {
	data?: SkillsSectionData;
}

export default function Skills({ data = defaultSkillsData }: SkillsProps) {
	return (
		<section
			id="skills"
			aria-labelledby="skills-heading"
			className="relative overflow-hidden bg-background-secondary"
		>
			<div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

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
						id="skills-heading"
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
				</div>

				{/* Skill Categories */}
				<div className="flex flex-col sm:flex-row flex-wrap gap-6">
					{data.categories.map((category) => {
						const CategoryIcon = categoryIcons[category.icon];

						return (
							<article
								key={category.title}
								className="flex min-w-0 flex-1 flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:basis-[calc(50%-12px)] lg:basis-[calc(50%-12px)]"
							>
								{/* Category Header */}
								<div className="flex items-start gap-4">
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
										<CategoryIcon size={25} />
									</div>

									<div>
										<h3 className="text-lg font-bold text-foreground">
											{category.title}
										</h3>

										<p className="mt-2 text-sm leading-6 text-muted">
											{category.description}
										</p>
									</div>
								</div>

								{/* Technology List */}
								<div className="mt-7 flex flex-wrap gap-3">
									{category.skills.map((skill) => {
										const SkillIcon = skillIcons[skill.icon];

										return (
											<div
												key={skill.name}
												className="flex items-center gap-2 rounded-lg border border-border bg-background-secondary px-3 py-2.5 transition-all duration-200 hover:border-primary/40 hover:bg-primary/5"
											>
												<SkillIcon className="size-5 shrink-0 text-primary-light" />

												<span className="text-sm font-medium text-foreground-secondary">
													{skill.name}
												</span>
											</div>
										);
									})}
								</div>
							</article>
						);
					})}
				</div>

				{/* Bottom Information */}
				<div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:flex-row sm:items-center">
					<div className="flex items-center gap-4">
						<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-light">
							<Code2 size={25} />
						</div>

						<div>
							<h3 className="font-semibold text-foreground">
								{data.learningBanner.title}
							</h3>

							<p className="mt-1 text-sm leading-6 text-muted">
								{data.learningBanner.description}
							</p>
						</div>
					</div>

					<span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary-light">
						{data.learningBanner.badge}
					</span>
				</div>
			</div>
		</section>
	);
}
