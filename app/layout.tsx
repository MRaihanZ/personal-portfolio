import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "Raihan | Software Engineer",
		template: "%s | Raihan",
	},
	description:
		"Personal portfolio showcasing my software development projects, technical skills, and professional experience.",
	applicationName: "Personal Portfolio",
	openGraph: {
		title: "Raihan | Software Engineer",
		description:
			"Explore my software development projects, technical skills, and experience.",
		type: "website",
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
		>
			<body>{children}</body>
		</html>
	);
}
