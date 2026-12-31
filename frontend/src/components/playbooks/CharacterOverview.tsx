import { useButtonSounds } from "button-sounds/react";
import { Dialog } from "radix-ui";
import { type ReactElement, useMemo, useRef, useState } from "react";
import { useGame } from "../../context/GameContext";
import { usePreferences } from "../../context/PreferencesContext";
import { PlayerRole } from "../../context/types";
import { KeeperSummary } from "../keeper/KeeperSummary";
import { GlassyButton } from "../shared/GlassyButton";
import { playbookBases } from "./content";
import { getIconFor } from "./content/icons/getIconForEmber";
import { CharacterCreateForm } from "./creation/CharacterCreateForm";
import { CustomCreateForm } from "./creation/CustomCreateForm";
import { PlaybookExpanded } from "./PlaybookExpanded";
import { PlaybookPane } from "./PlaybookPane";
import { type Character, type playbookKey, playbookKeys } from "./types";

type Tab = {
	title: string;
	icon: ReactElement;
	content: ReactElement;
};

export function CharacterOverview() {
	const {
		user,
		gameState: { players = [] },
	} = useGame();
	const characters = players
		.map((player) => player.character)
		.filter((character): character is Character => character !== null);

	const myCharacter = characters.find(
		(character) => character.playerId === user.id,
	);
	const showCreate = !myCharacter && user.role !== PlayerRole.KEEPER;

	const tabs: Tab[] = useMemo(() => {
		return [
			{
				title: "Overview",
				icon: (
					<img src="/gauntlet-logo.png" alt="Overview" height={24} width={24} />
				),
				content: <KeeperSummary />,
			},
			...characters.map((character) => {
				const myChar = character.playerId === user.id;
				return {
					title: character.name,
					icon: getIconFor(character.playbook),
					content: myChar ? (
						<PlaybookExpanded id={character.playerId} />
					) : (
						<PlaybookPane id={character.playerId} />
					),
				};
			}),
		];
	}, [characters, user.id]);

	const initialTab = useMemo(() => {
		const initialTabName =
			user.role === PlayerRole.KEEPER || !myCharacter
				? "Overview"
				: myCharacter.name;
		return tabs.find((tab) => tab.title === initialTabName) ?? tabs[0];
	}, [tabs, myCharacter, user.role]);
	const [activeTab, setActiveTab] = useState<Tab>(initialTab);

	//TODO - figure out how to reset your tab if the tab you're on disappears

	return (
		<div className="m-0 flex flex-col h-full w-full md:w-1/2 z-5 overflow-hidden gap-0">
			{showCreate && <CharacterCreationStarter />}
			<div className="grid grid-cols-3 md:grid-cols-5">
				{tabs.map((tab) => (
					<NavButton
						key={`navTab-${tab.title}`}
						tab={tab}
						activeTab={activeTab}
						setActiveTab={setActiveTab}
					/>
				))}
			</div>
			{activeTab.content}
		</div>
	);
}

function NavButton({
	tab,
	activeTab,
	setActiveTab,
}: {
	tab: Tab;
	activeTab: Tab;
	setActiveTab: (tab: Tab) => void;
}) {
	const buttonRef = useRef(null);
	const { prefersSoundOff } = usePreferences();
	useButtonSounds(buttonRef, "sd-metallic", {
		volume: prefersSoundOff ? 0 : 0.25,
	});
	return (
		<button
			type="button"
			ref={buttonRef}
			key={`navbutton-${tab.title}`}
			onClick={() => setActiveTab(tab)}
			className={`border border-b-0 rounded-lg rounded-br-none rounded-bl-none p-1 inline-flex gap-2 items-center justify-center" ${tab.title === activeTab.title ? "bg-theme-bg-secondary text-theme-text-accent border-theme-border-accent" : ""}`}
		>
			<div className="h-full w-6 p-0">{tab.icon}</div>{" "}
			<span className="text-sm whitespace-nowrap">
				{truncateText({ text: tab.title })}
			</span>
		</button>
	);
}

function truncateText({
	text,
	maxLength = 12,
}: {
	text: string;
	maxLength?: number;
}) {
	if (text.length <= maxLength) {
		return text;
	} else {
		const truncated = text.slice(0, maxLength);
		return `${truncated}…`;
	}
}

function CharacterCreationStarter() {
	const { gameState, updateGameState, user } = useGame();
	const [key, setKey] = useState<playbookKey | null>(null);
	const [open, setOpen] = useState(true);
	const activeEmbers = gameState.players
		.filter((player) => player.character !== null)
		.map((player) => {
			return { name: player.name, playbook: player.character?.playbook };
		});

	const floatKeeperToTop = !gameState.players.some(
		(player) => player.role === PlayerRole.KEEPER,
	);

	const setRoleToKeeper = () => {
		updateGameState({
			players: gameState.players.map((player) => {
				if (player.id === user.id) {
					return { ...player, role: PlayerRole.KEEPER };
				}
				return player;
			}),
		});
	};

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Portal>
				<Dialog.Overlay className="DialogOverlay" />
				<Dialog.Content className="DialogContentWide">
					<div className="border-2 border-theme-border-accent  p-4 h-full flex flex-col overflow-hidden">
						{key ? (
							<>
								<button
									type="button"
									onClick={() => setKey(null)}
									className="self-start text-sm text-theme-text-muted hover:text-theme-text-primary mb-2 shrink-0"
								>
									← Back to Embers
								</button>
								<div className="flex-1 overflow-y-auto min-h-0">
									{key === playbookKeys.custom ? (
										<CustomCreateForm />
									) : (
										<CharacterCreateForm playbookKey={key} />
									)}
								</div>
							</>
						) : (
							<div className="flex flex-col gap-4 h-full">
								<Dialog.Title className="text-2xl font-bold text-center text-theme-text-accent shrink-0">
									Choose an Ember
								</Dialog.Title>
								{floatKeeperToTop && (
									<GlassyButton key="keeper" onClick={setRoleToKeeper}>
										Play as Keeper (No Character)
									</GlassyButton>
								)}
								<div className="flex flex-col md:grid md:grid-cols-2 gap-2 overflow-y-auto">
									{Object.values(playbookKeys).map((playbookKey) => {
										const base = playbookBases[playbookKey];
										const activeEmber = activeEmbers.find(
											(ember) => ember.playbook === playbookKey,
										);
										return (
											<GlassyButton
												key={playbookKey}
												onClick={() => setKey(playbookKey)}
											>
												{base.title}{" "}
												<span className="text-sm text-theme-text-muted italic hover:text-theme-text-accent">
													{activeEmber ? `(Played by ${activeEmber.name})` : ""}
												</span>
											</GlassyButton>
										);
									})}
									{!floatKeeperToTop && (
										<GlassyButton
											key="keeper"
											onClick={() => setRoleToKeeper()}
										>
											Play as Keeper (No Character)
										</GlassyButton>
									)}
								</div>
							</div>
						)}
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
