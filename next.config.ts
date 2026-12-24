import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	output: "standalone",
	compress: false,
	allowedDevOrigins: ["192.168.1.2"],
	experimental: {
		agentFeedback: true,
		globalNotFound: true,
	},
	cacheComponents: true,
	partialPrefetching: true,
	async redirects() {
		return [
			{
				source: "/",
				destination: "/en",
				permanent: false,
			},
		];
	},
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
};

export default nextConfig;
