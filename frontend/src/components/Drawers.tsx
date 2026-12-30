import { type ReactElement, useState } from "react";
import { ReactComponent as Logo } from "./assets/tlr-logo.svg";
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
import { ReactComponent as PlayersIcon } from "./playbooks/drawer/group.svg";
import { PullOutCharacterOverview } from "./playbooks/drawer/PullOutDrawer";
import { ReactComponent as BookIcon } from "./referenceSheet/book.svg";
import { ReferenceSheet } from "./referenceSheet/referenceSheet";
import { ReactComponent as HeartShieldIcon } from "./safety/heartshield.svg";
import { SafetyPane } from "./safety/SafetySheet";
import { ReactComponent as CogIcon } from "./settings/cog.svg";
import { SettingsPane } from "./settings/SettingsPane";

type Tab = {
	title: string;
	icon: ReactElement;
	content: ReactElement;
	mobileOnly?: boolean;
};
const tabKeys = [
	"reference",
	"notes",
	"journeys",
	"mystery",
	"home",
	"players",
	"tower",
	"safety",
	"settings",
];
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

export function Drawers() {
	const desktopTabs = tabs.filter((tab) => !tab.mobileOnly);
	const [activeTab, setActiveTab] = useState<Tab>(
		desktopTabs.find((tab) => tab.title === "Mysteries") ?? tabs[0],
	);
	return (
		<div className="hidden md:flex w-1/2 h-full flex-col justify-start items-start">
			<div className="m-0 flex flex-col h-full z-5 overflow-hidden gap-0">
				<div className="grid grid-cols-5">
					{tabs.map((tab) => {
						return (
							<button
								type="button"
								key={`navbutton-${tab.title}`}
								onClick={() => setActiveTab(tab)}
								className={`border border-b-0 rounded-lg rounded-br-none rounded-bl-none p-2 inline-flex gap-2 items-center justify-center" ${tab.title === activeTab.title ? "bg-theme-bg-secondary text-theme-text-accent border-theme-border-accent" : ""}`}
							>
								<div className="h-full w-6 p-0">{tab.icon}</div>{" "}
								<span className="text-sm whitespace-nowrap">{tab.title}</span>
							</button>
						);
					})}
				</div>
				{activeTab.content}
			</div>
		</div>
	);
}

// export function MobileDrawerNavigation() {
// 	const [refOpen, setRefOpen] = useState(false);
// 	const [playersOpen, setPlayersOpen] = useState(false);
// 	const [mysteryOpen, setMysteryOpen] = useState(false);
// 	const [settingsOpen, setSettingsOpen] = useState(false);
// 	const [notesOpen, setNotesOpen] = useState(false);
// 	const [towerOpen, setTowerOpen] = useState(false);
// 	const [journeysOpen, setJourneysOpen] = useState(false);
// 	const [safetyOpen, setSafetyOpen] = useState(false);

// 	const closeAllExcept = (key: (typeof tabKeys)[number] | null) => {
// 		setRefOpen(false);
// 		setMysteryOpen(false);
// 		setPlayersOpen(false);
// 		setNotesOpen(false);
// 		setJourneysOpen(false);
// 		setSafetyOpen(false);
// 		setSettingsOpen(false);
// 		setTowerOpen(false);
// 		switch (key) {
// 			case "reference":
// 				setRefOpen(true);
// 				break;
// 			case "mystery":
// 				setMysteryOpen(true);
// 				break;
// 			case "players":
// 				setPlayersOpen(true);
// 				break;
// 			case "notes":
// 				setNotesOpen(true);
// 				break;
// 			case "safety":
// 				setSafetyOpen(true);
// 				break;
// 			case "journeys":
// 				setJourneysOpen(true);
// 				break;
// 			case "settings":
// 				setSettingsOpen(true);
// 				break;
// 			case "tower":
// 				setTowerOpen(true);
// 				break;
// 			default:
// 				break;
// 		}
// 	};

// 	return (
// 		<div className="flex md:hidden">
// 			<div className="flex absolute top-0 left-0 w-full h-full flex-col justify-start items-start pointer-events-none pb-16">
// 				<ReferenceSheet isOpen={refOpen} setIsOpen={setRefOpen} />
// 				<MysterySheet isOpen={mysteryOpen} setIsOpen={setMysteryOpen} />
// 				<JourneySheet isOpen={journeysOpen} setIsOpen={setJourneysOpen} />
// 				<PullOutCharacterOverview
// 					isOpen={playersOpen}
// 					setIsOpen={setPlayersOpen}
// 				/>
// 				<TowerSheet isOpen={towerOpen} setIsOpen={setTowerOpen} />
// 				<NotesPane isOpen={notesOpen} setIsOpen={setNotesOpen} />
// 				<SafetyPane isOpen={safetyOpen} setIsOpen={setSafetyOpen} />
// 				<SettingsPane isOpen={settingsOpen} setIsOpen={setSettingsOpen} />
// 			</div>
// 			<div className="absolute bottom-0 left-0 mx-0 w-full h-auto flex justify-stretch items-center whitespace-nowrap isolate z-10">
// 				{tabs.map((tab) => (
// 					<button
// 						type="button"
// 						className={`mobileNavButton ${tab.title === "home" ? "flex-1 scale-125 z-15 bg-theme-bg-accent" : "scale-100 z-10"}`}
// 						onClick={() => closeAllExcept(tab.title)}
// 						key={tab.title}
// 					>
// 						{tab.icon}
// 					</button>
// 				))}
// 			</div>
// 		</div>
// 	);
// }
