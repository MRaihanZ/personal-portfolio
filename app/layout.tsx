import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	metadataBase: new URL("https://mraihanz.my.id"),
	title: {
		default: "Raihan | Software Engineer",
		template: "%s | Raihan",
	},
	description:
		"Personal portfolio showcasing my software development projects, technical skills, and professional experience.",
	applicationName: "Muhammad Raihan Zhafran Personal Portfolio",
	openGraph: {
		title: "Raihan | Software Engineer",
		description:
			"Explore my software development projects, technical skills, and experience.",
		type: "website",
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className="h-full antialiased">
			<body>{children}</body>
		</html>
	);
}
