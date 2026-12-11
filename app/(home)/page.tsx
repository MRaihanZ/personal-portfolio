import { Suspense } from "react";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Contact from "./components/contact";
import Footer from "./components/footer";
import LoadingProjects from "./components/loadingProjects";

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
