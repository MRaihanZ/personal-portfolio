"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import enLocale from "@/data/locales/en.json";
import type { LocaleData } from "@/types/locale";

const defaultBackButtonLabel = (enLocale as LocaleData).notFound
	.backButtonLabel;

interface BackButtonProps {
	label?: string;
}

export default function BackButton({
	label = defaultBackButtonLabel,
}: BackButtonProps) {
	const router = useRouter();

	return (
		<button
			type="button"
			onClick={() => router.back()}
			className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-light cursor-pointer"
		>
			<ArrowLeft
				size={19}
				className="transition-transform duration-300 group-hover:-translate-x-1"
			/>
			{label}
		</button>
	);
}
