import { motion } from "framer-motion";
import { usePreferences } from "../../context/PreferencesContext";
import { ReactComponent as BorderIcon } from "../assets/border.svg";

export function DecorativeBorder({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`flex-1 h-auto md:min-h-[95%] w-full relative z-0 border-theme-border-accent border-2 p-4 pb-10 md:pb-4 bg-theme-bg-primary/80 flex flex-col gap-2 overflow-y-auto ${className}`}
		>
			{children}
			<div className="absolute inset-0 h-full w-full pointer-events-none z-[-1]">
				<BorderIcon className="text-theme-border-accent absolute top-0 left-0 w-12 h-12 transform rotate-90" />
				<BorderIcon className="text-theme-border-accent absolute bottom-0 right-0 w-12 h-12 transform -rotate-90" />
				<BorderIcon className="text-theme-border-accent absolute top-0 right-0 w-12 h-12 rotate-180" />
				<BorderIcon className="text-theme-border-accent absolute bottom-0 left-0 w-12 h-12 transform " />
			</div>
		</div>
	);
}

export function BorderedTray({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	const { prefersReducedMotion } = usePreferences();
	const mobileScreenSize = window.innerWidth < 768;

	const transitionLeft =
		!prefersReducedMotion && !mobileScreenSize ? "-50%" : 0;
	const transitionTop = mobileScreenSize && !prefersReducedMotion ? "100%" : 0;
	const transitionOpacity = prefersReducedMotion ? 0 : 1;

	return (
		<motion.div
			initial={{
				left: transitionLeft,
				y: transitionTop,
				opacity: transitionOpacity,
			}}
			animate={{ left: 0, y: 0, opacity: 1 }}
			exit={{
				left: transitionLeft,
				y: transitionTop,
				opacity: transitionOpacity,
			}}
			transition={{
				duration: prefersReducedMotion ? 0 : mobileScreenSize ? 0.35 : 0.7,
				ease: "linear",
			}}
			className={`w-full h-full flex flex-col justify-start items-center bg-theme-bg-secondary z-10 pointer-events-auto border-theme-border-accent border-2 overflow-y-scroll p-1 relative ${prefersReducedMotion ? "transition-all ease-linear" : ""} ${className}`}
		>
			{children}
		</motion.div>
	);
}

export function Decorated({ children }: { children: React.ReactNode }) {
	return (
		<div className="relative p-8 border-2 border-theme-border-accent rounded-lg flex flex-col gap-2">
			{children}
			<div className="absolute inset-0 h-full w-full pointer-events-none z-[-1]">
				<BorderIcon className="text-theme-border-accent absolute top-0 right-0 w-12 h-12 rotate-180" />
				<BorderIcon className="text-theme-border-accent absolute bottom-0 left-0 w-12 h-12 transform " />
			</div>
		</div>
	);
}
