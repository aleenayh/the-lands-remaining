import { useCallback } from "react";
import { useGame } from "../../../context/GameContext";
import { Section } from "../../shared/Section";
import { customFieldOrFallback, playbookBases } from "../content";
import { type Character, playbookKeys } from "../types";

export function Cinders({
	character,
	markedOnly,
}: {
	character: Character;
	markedOnly?: boolean;
}) {
	const {
		updateGameState,
		gameState,
		user: { id },
	} = useGame();
	const editable = id === character.playerId;
	const { cinders } =
		character.playbook === playbookKeys.custom
			? {
					cinders: customFieldOrFallback(character, "cinderDefinitions")
						.value as Record<number, string>,
				}
			: playbookBases[character.playbook];
	const markedCinders = character.cinders;
	const kindlingGateMarked = character.fireToCome["The Kindling Gate"] === true;

	const onToggle = useCallback(
		(checked: boolean, key: number) => {
			updateGameState({
				players: gameState.players.map((p) =>
					p.id === character.playerId && p.character
						? {
								...p,
								character: {
									...p.character,
									cinders: { ...character.cinders, [key]: checked },
								},
							}
						: p,
				),
			});
		},
		[updateGameState, gameState.players, character],
	);

	return (
		<div className="w-full flex flex-col gap-2">
			{!markedOnly && (
				<h3 className="text-xl font-bold text-theme-text-accent">Cinders</h3>
			)}
			{Object.entries(cinders).map(([key, value]) => {
				const marked = markedCinders[parseInt(key, 10)] === true;
				if (markedOnly && !marked) return null;
				const crossedOut = shouldCrossOutCinder(
					kindlingGateMarked,
					parseInt(key, 10),
					character,
				);
				if (crossedOut && !editable) return null;
				return (
					<div
						key={`cinder-${key}`}
						className="flex items-start gap-2 text-left"
					>
						{!markedOnly && (
							<input
								id={value}
								type="checkbox"
								checked={marked}
								disabled={!editable}
								onChange={(e) => onToggle(e.target.checked, parseInt(key, 10))}
							/>
						)}
						<label
							className={`text-sm ${editable ? "cursor-pointer" : ""}`}
							htmlFor={value}
						>
							<span
								className={`${crossedOut ? "text-theme-text-muted line-through" : ""} ${marked ? "font-bold text-theme-text-accent" : ""}`}
							>
								{value}
							</span>
						</label>
					</div>
				);
			})}
			{kindlingGateMarked && (
				<Section title="The Kindling Gate" collapsible={true} minify>
					<div className="text-sm italic text-theme-text-secondary">
						If you have marked The Kindling Gate, track effects below.
					</div>
					<div className="flex gap-2 justify-center items-center">
						{Array.from({ length: 6 }).map((_, index) => {
							return (
								<input
									type="checkbox"
									key={`kindling-gate-tracker-${
										// biome-ignore lint/suspicious/noArrayIndexKey: just boxes
										index
									}`}
									checked={markedCinders[index + 6] === true}
									onChange={(e) => onToggle(e.target.checked, index + 6)}
								/>
							);
						})}
					</div>
					<div className="text-sm text-theme-text-primary text-left">
						Whenever you act in accordance with—or are negatively affected
						by—the Herald Condition, mark a box. When all the boxes are marked,
						you can unmark them to unmark the Cinder. The Herald Condition
						cannot be cleared in the normal ways, but you can choose to clear it
						in order to get an automatic 12+ on a roll. If you do this, cross
						out The Kindling Gate and no longer mark these boxes.
					</div>
				</Section>
			)}
		</div>
	);
}

function shouldCrossOutCinder(
	kindlingGateMarked: boolean,
	key: number,
	character: Character,
) {
	if (!kindlingGateMarked) return false;
	const heraldCondition = character.conditions.find((condition) =>
		condition.toLowerCase().includes("herald"),
	);
	if (!heraldCondition) return false;
	const cinderRecord =
		character.playbook === playbookKeys.custom
			? (customFieldOrFallback(character, "cinderDefinitions").value as Record<
					number,
					string
				>)
			: playbookBases[character.playbook].cinders;

	//if no cinders match the condition we should  not cross out any of them
	const cindersThatMatchCondition = Object.entries(cinderRecord).filter(
		([_, value]) => {
			const thisCinderTitle = value.split("-")[0].trim().toLowerCase();
			return heraldCondition.toLowerCase().includes(thisCinderTitle);
		},
	);
	if (cindersThatMatchCondition.length === 0) return false;

	const thisCinderTitle = cinderRecord[key]?.split("-")[0].trim().toLowerCase();
	if (heraldCondition.toLowerCase().includes(thisCinderTitle)) return false;
	return true;
}
