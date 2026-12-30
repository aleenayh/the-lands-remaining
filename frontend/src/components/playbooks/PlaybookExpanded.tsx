import { useMemo, useState } from "react";
import { useGame } from "../../context/GameContext";
import { DecorativeBorder } from "../shared/DecorativeBorder";
import { DiceIndicator } from "../shared/Dice";
import { Section } from "../shared/Section";
import { AdvancementTab } from "./advancement/AdvancementTab";
import { AbilityBoxes } from "./sharedComponents/AbilityBoxes";
import { Cinders } from "./sharedComponents/Cinders";
import { Conditions } from "./sharedComponents/Conditions";
import { ExperienceTracker } from "./sharedComponents/ExperienceTracker";
import { Fires } from "./sharedComponents/Fires";
import { Moves } from "./sharedComponents/Moves";
import { Questions } from "./sharedComponents/Questions";
import { Relics } from "./sharedComponents/Relics";
import type { Character } from "./types";

const tabsConfig = (character: Character) => [
	{
		label: "Moves",
		component: <Moves character={character} />,
	},
	{
		label: "Relics & Equipment",
		component: <Relics character={character} />,
	},
	{
		label: "Fires",
		component: <Fires character={character} />,
	},
	{
		label: "Cinders",
		component: <Cinders character={character} />,
	},
	{
		label: "Questions",
		component: <Questions character={character} />,
	},
	{
		label: "More",
		component: <AdvancementTab character={character} />,
	},
];
export function PlaybookExpanded({ id }: { id: string }) {
	const { gameState } = useGame();
	const character = gameState.players.find(
		(p) => p.id === id && p.character,
	)?.character;
	const tabs = useMemo(() => {
		if (!character) return [];
		return tabsConfig(character);
	}, [character]);
	const [activeTab, setActiveTab] = useState<keyof typeof tabs | null>(
		!character ? null : (tabs[1].label as keyof typeof tabs),
	);
	if (!character) return null;

	return (
		<DecorativeBorder>
			<div className="w-full grid grid-cols-[.25fr_auto_.25fr] border-b border-theme-border">
				<DiceIndicator playerId={character.playerId} />
				<h1 className="text-2xl font-bold text-center text-theme-text-accent shrink-0 whitespace-normal text-balance">
					{character.name}
				</h1>
				<div />
			</div>
			<div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 min-w-0 flex flex-col gap-3">
				<Section title="Conditions">
					<Conditions character={character} />
				</Section>

				<AbilityBoxes stats={character.abilities} />
				<ExperienceTracker character={character} />

				<div className="flex gap-1 justify-center text-md flex-wrap">
					{tabs.map((tab) => (
						<button
							type="button"
							className={
								activeTab === tab.label
									? "bg-theme-bg-accent text-theme-text-accent border-theme-border-accent border-2 rounded-lg p-1"
									: "bg-theme-bg-secondary text-theme-text-secondary border-theme-bg-primary border-2 rounded-lg p-1"
							}
							onClick={() => setActiveTab(tab.label as keyof typeof tabs)}
							key={tab.label}
						>
							{tab.label}
						</button>
					))}
				</div>
				{tabs.find((tab) => tab.label === activeTab)?.component}
			</div>
		</DecorativeBorder>
	);
}
