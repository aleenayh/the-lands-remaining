import { useButtonSounds } from "button-sounds/react";
import { type ReactElement, useRef, useState } from "react";
import { ReactComponent as CrownIcon } from "./dominion/crown.svg";
import { DominionSheet } from "./dominion/DominionSheet";
import { ReactComponent as FootprintsIcon } from "./journeys/footprints.svg";
import { JourneySheet } from "./journeys/JourneySheet";
import { ReactComponent as TowerIcon } from "./mourningTower/tower.svg";
import { TowerSheet } from "./mourningTower/towerSheet";
import { ReactComponent as HourglassIcon } from "./mystery/hourglass.svg";
import { MysterySheet } from "./mystery/MysterySheet";
import { NotesPane } from "./notes/NotesPane";
import { ReactComponent as NotesIcon } from "./notes/quill.svg";
import { ReactComponent as BookIcon } from "./referenceSheet/book.svg";
import { ReferenceSheet } from "./referenceSheet/referenceSheet";
import { ReactComponent as HeartShieldIcon } from "./safety/heartshield.svg";
import { SafetyPane } from "./safety/SafetySheet";
import { ReactComponent as CogIcon } from "./settings/cog.svg";
import { SettingsPane } from "./settings/SettingsPane";
import { usePreferences } from "../context/PreferencesContext";

type Tab = {
	title: string;
	icon: ReactElement;
	content: ReactElement;
	mobileOnly?: boolean;
};

const tabs: Tab[] = [
	{
		title: "Reference",
		icon: <BookIcon className="w-full h-full" />,
		content: <ReferenceSheet />,
	},
	{
		title: "Mysteries",
		icon: <HourglassIcon className="w-full h-full" />,
		content: <MysterySheet />,
	},
	{
		title: "The Lord Question",
		icon: <CrownIcon className="w-full h-full" />,
		content: <DominionSheet />,
	},
	{
		title: "Journeys",
		icon: <FootprintsIcon className="w-full h-full" />,
		content: <JourneySheet />,
	},
	// {
	// 	title: "Other Embers",
	// 	icon: <PlayersIcon className="w-full h-full" />,
	// 	content: <PullOutCharacterOverview />,
	// 	mobileOnly: true,
	// },
	{
		title: "Personal Notes",
		icon: <NotesIcon className="w-full h-full" />,
		content: <NotesPane />,
	},
	{
		title: "The Mourning Tower",
		icon: <TowerIcon className="w-full h-full" />,
		content: <TowerSheet />,
	},
	{
		title: "Safety",
		icon: <HeartShieldIcon className="w-full h-full" />,
		content: <SafetyPane />,
	},
	{
		title: "Settings",
		icon: <CogIcon className="w-full h-full" />,
		content: <SettingsPane />,
	},
];

export function ContentPane() {
	const desktopTabs = tabs.filter((tab) => !tab.mobileOnly);
	const [activeTab, setActiveTab] = useState<Tab>(
		desktopTabs.find((tab) => tab.title === "Mysteries") ?? tabs[0],
	);
	return (
		<div className="-ml-2 w-1/2 h-full flex-col justify-start items-stretch overflow-x-clip">
			<div className="m-0 flex flex-col h-full overflow-hidden gap-0">
				<div className="w-full overflow-clip flex justify-stretch h-fit items-start border-b border-theme-border isolate flex-wrap md:flex-nowrap">
					{tabs.map((tab) => {
						return (
							<ControlPaneTab
								key={`navTab-${tab.title}`}
								tab={tab}
								active={tab.title === activeTab.title}
								onClick={() => setActiveTab(tab)}
							/>
						);
					})}
				</div>
				{activeTab.content}
			</div>
		</div>
	);
}

function ControlPaneTab({
	tab,
	active,
	onClick,
}: {
	tab: Tab;
	active: boolean;
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {
	const buttonRef = useRef(null);
	const { prefersSoundOff } = usePreferences();
	useButtonSounds(buttonRef, "sd-metallic", {
		volume: prefersSoundOff ? 0 : 0.25,
	});

	return (
		<button
			key={tab.title}
			ref={buttonRef}
			type="button"
			className={`w-fit border border-b-0 rounded-lg rounded-br-none rounded-bl-none p-1 inline-flex items-center justify-center group ${active ? "bg-theme-bg-secondary text-theme-text-accent border-theme-border-accent" : ""}`}
			onClick={onClick}
		>
			<span className="shrink-0 h-full w-6">{tab.icon}</span>

			<TextOnHover text={tab.title} expanded={active} />
		</button>
	);
}

function TextOnHover({ text, expanded }: { text: string; expanded: boolean }) {
	return (
		<>
			<span
				className={`
									whitespace-nowrap
									overflow-hidden
									text-md
									text-theme-text-muted
									transition-[max-width,opacity,margin]
									duration-300
									ease-out

									${
										expanded
											? `
															mx-2
															max-w-56
															opacity-100
															text-theme-text-primary
													`
											: `
															mx-0
															max-w-0
															opacity-0

															group-hover:mx-2
															group-hover:max-w-48
															group-hover:opacity-80

															group-hover:delay-200
													`
									}
							`}
			>
				{text}
			</span>

			<span className="sr-only">{text}</span>
		</>
	);
}
