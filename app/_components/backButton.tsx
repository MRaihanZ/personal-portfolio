"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
	label: string;
	fallbackHref: string;
}

export default function BackButton({ label, fallbackHref }: BackButtonProps) {
	const router = useRouter();

	const handleBack = () => {
		const hasInternalReferrer = (() => {
			if (!document.referrer) return false;
			try {
				return new URL(document.referrer).origin === window.location.origin;
			} catch {
				return false;
			}
		})();

		if (window.history.length > 1 && hasInternalReferrer) {
			router.back();
			return;
		}

		router.push(fallbackHref);
	};

	return (
		<button
			type="button"
			onClick={handleBack}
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
