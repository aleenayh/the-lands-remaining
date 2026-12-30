import { useGame } from "../../../context/GameContext";
import { PlayerRole } from "../../../context/types";
import { CopyInvite } from "../../settings/GameInfo";
import { Section } from "../../shared/Section";
import { PlaybookPane } from "../PlaybookPane";
import type { Character } from "../types";

export function PullOutCharacterOverview() {
	const {
		gameState,
		user: { id, role },
	} = useGame();
	const otherCharacters = gameState.players
		.filter((player) => player.id !== id)
		.map((player) => player.character)
		.filter((character): character is Character => character !== null);

	return (
		<div>
			<h1 className="text-2xl font-bold text-theme-text-accent">
				{role === PlayerRole.PLAYER && "Other "}Embers
			</h1>
			{otherCharacters.length > 0 ? (
				<div className="w-full min-w-0 flex flex-col gap-2 overflow-y-auto">
					{otherCharacters.map((character) => (
						<Section
							key={character.playerId}
							title={character.name}
							collapsible={true}
						>
							<PlaybookPane id={character.playerId} />
						</Section>
					))}
				</div>
			) : (
				<CopyInvite />
			)}
		</div>
	);
}
