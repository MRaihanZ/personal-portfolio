"use client";

export default function activeNavbarIndex(index: number) {
	window.dispatchEvent(
		new CustomEvent("navbar-update", {
			detail: index,
		}),
	);
}
