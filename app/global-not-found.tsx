import type { Metadata } from "next";
import "./globals.css";
import NotFoundView from "./_components/notFoundView";

export const metadata: Metadata = {
	title: "404 - Page Not Found | Raihan",
	description:
		"The page you are looking for does not exist, might have been moved, or is temporarily unavailable.",
};

export default function GlobalNotFound() {
	return (
		<html lang="en" className="h-full antialiased">
			<body>
				<NotFoundView />
			</body>
		</html>
	);
}
