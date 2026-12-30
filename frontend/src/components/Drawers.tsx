import { useButtonSounds } from "button-sounds/react";
import { type ReactElement, useRef, useState } from "react";
import { useGame } from "../context/GameContext";
import { ReactComponent as Logo } from "./assets/tlr-logo.svg";
import { ReactComponent as CrownIcon } from "./dominion/crown.svg";
import { DominionSheet } from "./dominion/DominionSheet";
import { ReactComponent as FootprintsIcon } from "./journeys/footprints.svg";
import { JourneySheet } from "./journeys/JourneySheet";
import { KeeperSummary } from "./keeper/KeeperSummary";
import { ReactComponent as TowerIcon } from "./mourningTower/tower.svg";
import { TowerSheet } from "./mourningTower/towerSheet";
import { ReactComponent as HourglassIcon } from "./mystery/hourglass.svg";
import { MysterySheet } from "./mystery/MysterySheet";
import { NotesPane } from "./notes/NotesPane";
import { ReactComponent as NotesIcon } from "./notes/quill.svg";
import { ReactComponent as PlayersIcon } from "./playbooks/drawer/group.svg";
import { PullOutCharacterOverview } from "./playbooks/drawer/PullOutDrawer";
import { PlaybookExpanded } from "./playbooks/PlaybookExpanded";
import type { Character } from "./playbooks/types";
import { ReactComponent as BookIcon } from "./referenceSheet/book.svg";
import { ReferenceSheet } from "./referenceSheet/referenceSheet";
import { ReactComponent as HeartShieldIcon } from "./safety/heartshield.svg";
import { SafetyPane } from "./safety/SafetySheet";
import { ReactComponent as CogIcon } from "./settings/cog.svg";
import { SettingsPane } from "./settings/SettingsPane";
import { BorderedTray } from "./shared/DecorativeBorder";

type Tab = {
	title: string;
	icon: ReactElement;
	content: ReactElement;
	mobileOnly?: boolean;
};

const tabFactory = (character?: Character | null): Tab[] => {
	return [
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
		{
			title: "main",
			icon: <Logo className="w-full h-full" />,
			content: {
				...(character ? (
					<PlaybookExpanded id={character.playerId} />
				) : (
					<KeeperSummary />
				)),
			},
			mobileOnly: true,
		},
		{
			title: "Other Embers",
			icon: <PlayersIcon className="w-full h-full" />,
			content: <PullOutCharacterOverview />,
			mobileOnly: true,
		},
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
};

//TODO TODO TODO TODO TODO TODO
export function MobileView() {
	const {
		gameState,
		user: { id },
	} = useGame();
	const myChar = gameState.players.find(
		(player) => player.id === id,
	)?.character;
	const tabs = tabFactory(myChar);
	const [activeContent, setActiveContent] = useState("main");

	return (
		<div className="flex md:hidden">
			<div className="flex absolute top-0 left-0 w-full h-full flex-col justify-start items-start pointer-events-none">
				<BorderedTray key={`trayFor-${activeContent}`}>
					{tabs.find((tab) => tab.title === activeContent)?.content}
				</BorderedTray>
			</div>
			<div className="absolute bottom-0 left-0 mx-0 w-full h-auto flex justify-stretch items-center whitespace-nowrap isolate z-10">
				{tabs.map((tab) => (
					<button
						type="button"
						className={`mobileNavButton ${tab.title === "home" ? "flex-1 scale-125 z-15 bg-theme-bg-accent" : "scale-100 z-10"}`}
						onClick={() => setActiveContent(tab.title)}
						key={tab.title}
					>
						{tab.icon}
					</button>
				))}
			</div>
		</div>
	);
}

function NavButton({
	tab,
	setActiveContent,
}: {
	tab: Tab;
	setActiveContent: (title: string) => void;
}) {
	const buttonRef = useRef(null);
	useButtonSounds(buttonRef, "sd-metallic", { volume: 0.25 });
	return (
		<button
			ref={buttonRef}
			type="button"
			className={`mobileNavButton ${tab.title === "home" ? "flex-1 scale-125 z-15 bg-theme-bg-accent" : "scale-100 z-10"}`}
			onClick={() => setActiveContent(tab.title)}
			key={tab.title}
		>
			{tab.icon}
		</button>
	);
}
