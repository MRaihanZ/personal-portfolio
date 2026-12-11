"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft, Compass, Ghost, Sparkles } from "lucide-react";

export default function NotFound() {
	const router = useRouter();

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-16">
			{/* Background Decorations */}
			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				{/* Purple Glow */}
				<div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

				<div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-accent-blue/10 blur-[120px]" />

				{/* Background Grid */}
				<div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[64px_64px] opacity-[0.12] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
			</div>

			{/* Main Content */}
			<div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
				{/* Decorative Icon */}
				<div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-surface shadow-xl shadow-primary/10">
					<Ghost size={38} strokeWidth={1.5} className="text-primary-light" />

					<Sparkles
						size={19}
						className="absolute -right-3 -top-3 text-accent-cyan"
					/>
				</div>

				{/* Error Code */}
				<div className="relative">
					<span className="select-none bg-linear-to-b from-primary-light via-primary to-primary/30 bg-clip-text text-[clamp(8rem,25vw,15rem)] leading-none font-black tracking-tighter text-transparent">
						404
					</span>

					{/* Decorative Glow */}
					<div className="pointer-events-none absolute inset-0 -z-10 bg-primary/20 blur-[70px]" />
				</div>

				{/* Error Heading */}
				<div className="mt-5">
					<span className="text-sm font-semibold tracking-[0.25em] text-primary-light">
						PAGE NOT FOUND
					</span>

					<h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
						Lost in the{" "}
						<span className="bg-linear-to-r from-accent-blue to-primary-light bg-clip-text text-transparent">
							Digital Space?
						</span>
					</h1>

					<p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
						Oops! The page you&apos;re looking for doesn&apos;t exist, might
						have been moved, or is temporarily unavailable. Let&apos;s get you
						back on track.
					</p>
				</div>

				{/* Back Button */}
				<button
					type="button"
					onClick={() => router.back()}
					className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-light cursor-pointer"
				>
					<ArrowLeft
						size={19}
						className="transition-transform duration-300 group-hover:-translate-x-1"
					/>
					Go Back
				</button>

				{/* Bottom Decoration */}
				<div className="mt-16 flex items-center gap-3 text-xs font-medium tracking-wider text-disabled">
					<Compass size={15} />

					<span>EXPLORING THE UNKNOWN</span>
				</div>
			</div>

			{/* Bottom Gradient */}
			<div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-primary/50 to-transparent" />
		</main>
	);
}
