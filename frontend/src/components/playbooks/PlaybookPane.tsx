import { useGame } from "../../context/GameContext";
import { DecorativeBorder } from "../shared/DecorativeBorder";
import { DiceIndicator } from "../shared/Dice";
import { Divider } from "../shared/Divider";
import { Section } from "../shared/Section";
import { AbilityBoxes } from "./sharedComponents/AbilityBoxes";
import { Cinders } from "./sharedComponents/Cinders";
import { Conditions } from "./sharedComponents/Conditions";
import { ExperienceTracker } from "./sharedComponents/ExperienceTracker";
import { Extras } from "./sharedComponents/Extras";
import { Fires } from "./sharedComponents/Fires";
import { Moves } from "./sharedComponents/Moves";
import { PlayerPill } from "./sharedComponents/PlayerPill";
import { Questions } from "./sharedComponents/Questions";
import { Relics } from "./sharedComponents/Relics";

export function PlaybookPane({ id }: { id: string }) {
	const { gameState } = useGame();
	const character = gameState.players.find(
		(p) => p.id === id && p.character,
	)?.character;
	if (!character) return null;
	return (
		<DecorativeBorder>
			<div className="w-full flex flex-col justify-center items-center border-b border-theme-border">
				<h2 className="text-lg whitespace-normal text-balance font-bold text-theme-text-accent shrink-0 truncate mx-6">
					{character.name}
				</h2>
				<div className="w-full -mt-4 flex justify-between items-center">
					<DiceIndicator playerId={character.playerId} />
					<PlayerPill playerId={character.playerId} />
				</div>
			</div>
			<div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 min-w-0 flex flex-col gap-0">
				<Section title="Conditions">
					<Conditions character={character} />
				</Section>
				<AbilityBoxes stats={character.abilities} abbreviate />
				<ExperienceTracker character={character} />
				<Section minify title="Moves" collapsible>
					<Moves character={character} />
					<Divider />
				</Section>
				<Section minify title="Relics & Equipment" collapsible>
					<Relics character={character} />
					<Divider />
				</Section>
				<Section minify title="Fires & Cinders" collapsible>
					<Fires character={character} />
					<Divider />
					<Cinders character={character} />
					<Divider />
				</Section>
				<Section minify title="Questions" collapsible>
					<Questions character={character} />
					<Divider />
				</Section>
				<Extras character={character} />
			</div>
		</DecorativeBorder>
	);
}
