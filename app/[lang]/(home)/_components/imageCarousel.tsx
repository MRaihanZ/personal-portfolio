"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import enLocale from "@/data/locales/en.json";
import type { ImageCarouselLabelsData, LocaleData } from "@/types/locale";

export type CarouselImage =
	| string
	| {
			src: string;
			alt: string;
	  };

const defaultCarouselLabels: ImageCarouselLabelsData = (
	enLocale as LocaleData
).imageCarousel;

interface ImageCarouselProps {
	images?: CarouselImage[];
	projectName: string;
	labels?: ImageCarouselLabelsData;
}

export default function ImageCarousel({
	images = [],
	projectName,
	labels = defaultCarouselLabels,
}: ImageCarouselProps) {
	const [currentIndex, setCurrentIndex] = useState(0);

	const normalizedImages = images.map((image, index) =>
		typeof image === "string"
			? {
					src: image,
					alt: `${projectName} ${labels.previewAltLabel} ${index + 1}`,
				}
			: image,
	);

	const totalImages = normalizedImages.length;
	const safeIndex = totalImages > 0 ? currentIndex % totalImages : 0;

	const handlePrev = () => {
		if (totalImages <= 1) return;
		setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
	};

	const handleNext = () => {
		if (totalImages <= 1) return;
		setCurrentIndex((prev) => (prev + 1) % totalImages);
	};

	return (
		<div className="relative flex flex-col items-center">
			{/* Ambient glow behind preview */}
			<div className="pointer-events-none absolute inset-4 rounded-full bg-primary/20 blur-3xl" />

			<div className="relative flex w-full items-center gap-2 sm:gap-3">
				{/* Previous Button */}
				<button
					type="button"
					onClick={handlePrev}
					disabled={totalImages <= 1}
					aria-label={labels.previousImageAriaLabel}
					className="z-10 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated/90 text-foreground-secondary transition-colors hover:border-primary/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
				>
					<ChevronLeft size={16} />
				</button>

				{/* Image Frame */}
				<div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-border bg-background-secondary shadow-2xl">
					{totalImages > 0 ? (
						<Image
							src={normalizedImages[safeIndex].src}
							alt={normalizedImages[safeIndex].alt}
							fill
							sizes="(max-width: 1024px) 100vw, 520px"
							className="object-fill transition-opacity duration-300"
						/>
					) : (
						<div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-primary/15 via-surface to-background-secondary p-6 text-center">
							<div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated text-primary-light">
								<ImageIcon size={22} />
							</div>
							<p className="text-sm font-medium text-foreground-secondary">
								{projectName} {labels.emptyTitleSuffix}
							</p>
							<p className="text-xs text-muted">{labels.emptySubtitle}</p>
						</div>
					)}
				</div>

				{/* Next Button */}
				<button
					type="button"
					onClick={handleNext}
					disabled={totalImages <= 1}
					aria-label={labels.nextImageAriaLabel}
					className="z-10 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated/90 text-foreground-secondary transition-colors hover:border-primary/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
				>
					<ChevronRight size={16} />
				</button>
			</div>

			{/* Pagination Dots */}
			<div className="mt-3 flex items-center justify-center gap-1.5">
				{totalImages > 0 ? (
					normalizedImages.map((image, index) => (
						<button
							key={`${image.src}-${index}`}
							type="button"
							onClick={() => setCurrentIndex(index)}
							aria-label={`${labels.goToSlideAriaLabelPrefix} ${index + 1}`}
							className={`h-1.5 cursor-pointer rounded-full transition-all ${
								index === safeIndex
									? "w-5 bg-primary-light"
									: "w-1.5 bg-muted/40 hover:bg-muted"
							}`}
						/>
					))
				) : (
					<span className="h-1.5 w-5 rounded-full bg-primary-light/60" />
				)}
			</div>
		</div>
	);
}
