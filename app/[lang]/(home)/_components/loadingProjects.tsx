export default function LoadingProjects() {
	return (
		<section
			id="projects"
			aria-labelledby="projects-heading"
			className="relative overflow-hidden"
		>
			<div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32 animate-pulse">
				{/* Section Heading */}
				<div className="mb-14 flex flex-col items-start">
					<div className="mb-4">
						<div className="h-4 w-61 bg-disabled/40"></div>
					</div>
					<div className="h-8.5 sm:h-9.5 lg:h-11.5 w-55 sm:w-65.5 lg:w-87 bg-disabled/40"></div>
					<div className="mt-5 max-w-2xl h-16.5 w-160 bg-disabled/40"></div>
				</div>

				{/* Project Cards */}
				<div className="flex flex-col md:flex-row flex-wrap items-stretch gap-7">
					{Array.from({ length: 3 }, (_, index) => (
						<article
							key={index}
							className="group flex min-w-0 flex-1 flex-col overflow-hidden sm:basis-[calc(50%-14px)] lg:basis-[calc(33.333%-19px)]"
						>
							<div className="h-187.5 w-97 bg-disabled/40"></div>
						</article>
					))}
				</div>

				{/* View More Projects */}
				<div className="mt-12 flex justify-center">
					<div className="h-13.5 w-66 bg-disabled/40"></div>
				</div>
			</div>
		</section>
	);
}
