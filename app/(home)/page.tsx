import { Suspense } from "react";

import Navbar from "./_components/navbar";
import Hero from "./_components/hero";
import About from "./_components/about";
import Skills from "./_components/skills";
import Projects from "./_components/projects";
import AiWorkflow from "./_components/aiWorkflow";
import Experience from "./_components/experience";
import Contact from "./_components/contact";
import Footer from "./_components/footer";
import LoadingProjects from "./_components/loadingProjects";

export default function HomePage() {
	return (
		<main>
			{/* client */}
			<Navbar />

			<main>
				{/* client */}
				<section id="home">
					<Hero />
				</section>
				<section id="about">
					<About />
				</section>
				<section id="skills">
					<Skills />
				</section>
				{/* client */}
				<section id="projects">
					<Suspense fallback={<LoadingProjects />}>
						<Projects />
					</Suspense>
				</section>
				<section id="ai-workflow">
					<AiWorkflow />
				</section>
				<section id="experience">
					<Experience />
				</section>
				<section id="contact">
					<Contact />
				</section>
			</main>

			<Footer />
		</main>
	);
}
