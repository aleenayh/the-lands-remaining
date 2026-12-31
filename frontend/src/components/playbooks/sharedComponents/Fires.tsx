import { useGame } from "../../../context/GameContext";
import { anchoresses } from "../../mourningTower/content";
import type { Anchoress } from "../../mourningTower/types";
import { customFieldOrFallback, playbookBases } from "../content";
import {
	type Character,
	type fireToComeKey,
	type playbookKey,
	playbookKeys,
} from "../types";

export function Fires({ character }: { character: Character }) {
	const {
		updateGameState,
		gameState,
		user: { id },
	} = useGame();
	const editable = id === character.playerId;

	const kindlingGateDisabled = gameState.players.some(
		(player) =>
			player.id !== character.playerId &&
			player.character?.fireToCome["The Kindling Gate"] === true,
	);

	const { fireToCome, oldFire } =
		character.playbook === playbookKeys.custom
			? {
					fireToCome: customFieldOrFallback(character, "fireToComeDefinitions")
						.value as Record<fireToComeKey, string>,
					oldFire: customFieldOrFallback(character, "oldFireDefinitions")
						.value as string[],
				}
			: playbookBases[character.playbook as playbookKey];
	const markedOldFire = character.oldFire;

	const otherFiresAvailable =
		calcAnchoressFires(gameState.tower.anchoresses) && editable;

	const shrineFires = character.shrineFires;

	const onToggleOldFire = (checked: boolean, index: number) => {
		const newOldFire = { ...character.oldFire, [String(index)]: checked };
		const fireText = oldFire[index];
		const outstandingNarrations = checked
			? [
					...(character.outstandingNarrations
						? character.outstandingNarrations
						: []),
					fireText,
				]
			: (character.outstandingNarrations ?? []).filter(
					(item) => item !== fireText,
				);
		updateGameState({
			players: gameState.players.map((player) =>
				player.id === character.playerId && player.character
					? {
							...player,
							character: {
								...player.character,
								outstandingNarrations,
								oldFire: newOldFire,
							},
						}
					: player,
			),
		});
	};

	const onToggleFireToCome = (checked: boolean, key: fireToComeKey) => {
		let outstandingNarrations = character.outstandingNarrations ?? [];
		if (fireToComeHasNarration(character.playbook, key)) {
			const prompt = fireToCome[key];
			if (checked) {
				outstandingNarrations?.push(prompt);
			} else {
				outstandingNarrations = outstandingNarrations?.filter(
					(nar) => nar !== prompt,
				);
			}
		}
		updateGameState({
			players: gameState.players.map((player) =>
				player.id === character.playerId
					? {
							...player,
							character: {
								...character,
								fireToCome: { ...character.fireToCome, [key]: checked },
								outstandingNarrations,
							},
						}
					: player,
			),
		});
	};

	const onToggleShrineFire = (text: string, checked: boolean) => {
		updateGameState({
			players: gameState.players.map((player) =>
				player.id === character.playerId && player.character
					? {
							...player,
							character: {
								...character,
								outstandingNarrations: [
									...(character.outstandingNarrations
										? character.outstandingNarrations
										: []),
									text,
								],
								shrineFires: [
									...(character.shrineFires ?? []).map((fire) =>
										fire.text === text ? { ...fire, marked: checked } : fire,
									),
								],
							},
						}
					: player,
			),
		});
	};
	return (
		<div className="grid grid-cols-2 gap-4">
			<div className="w-full flex flex-col gap-2">
				<h3 className="text-sm font-bold text-theme-text-accent text-center">
					The Old Fire
				</h3>
				{editable && (
					<p className="text-xs italic text-theme-text-muted">
						Mark the first unmarked box.
					</p>
				)}
				<div
					className={`${editable ? "flex flex-col" : "flex flex-row gap-x-0 gap-y-2 justify-start flex-wrap"}`}
				>
					{oldFire.map((fire, i) => {
						return (
							<div key={fire} className="flex items-start gap-2 text-left">
								<input
									id={`old-fire-${i}`}
									type="checkbox"
									checked={markedOldFire[i]}
									disabled={!editable}
									onChange={(e) => onToggleOldFire(e.target.checked, i)}
								/>
								<label
									className={`text-xs ${editable ? "cursor-pointer" : ""}`}
									htmlFor={`old-fire-${i}`}
								>
									{editable && (
										<span
											className={`${markedOldFire[i] ? "text-theme-text-muted line-through" : ""}`}
										>
											{fire}
										</span>
									)}
								</label>
							</div>
						);
					})}
				</div>
			</div>
			<div className="w-full flex flex-col gap-2">
				<h3 className="text-sm font-bold text-theme-text-accent text-center">
					The Fire to Come
				</h3>

				{editable && (
					<p className="text-xs italic text-theme-text-muted">
						If no boxes are marked, you may retire this character to obscurity.
						Otherwise, mark any box you wish.
					</p>
				)}
				{Object.entries(fireToCome).map(([key, fire]) => {
					const marked = character.fireToCome[key as fireToComeKey];
					const disabled = kindlingGateDisabled && key === "The Kindling Gate";
					const showTroubadourBoxes =
						key === "The Tinder Arch" &&
						character.playbook === playbookKeys.howlingTroubadour;
					return (
						<div key={fire} className="flex items-start gap-2 text-left">
							<input
								id={`fire-fire-${fire}`}
								type="checkbox"
								checked={marked}
								disabled={!editable}
								onChange={(e) =>
									onToggleFireToCome(e.target.checked, key as fireToComeKey)
								}
							/>
							<label
								className={`text-xs ${editable ? "cursor-pointer" : ""}`}
								htmlFor={`fire-fire-${fire}`}
							>
								<strong
									className={`${marked || disabled ? "text-theme-text-muted line-through" : ""}`}
								>
									{key}
								</strong>
								{editable ? ": " : " "}
								{editable && (
									<span
										className={`${marked || disabled ? "text-theme-text-muted line-through" : ""}`}
									>
										{fire}
									</span>
								)}
								{showTroubadourBoxes && (
									<HowlingTroubadourBoxes character={character} />
								)}
							</label>
						</div>
					);
				})}
			</div>
			{shrineFires && shrineFires.length > 0 && (
				<div className="col-span-2 text-sm">
					<h3 className="text-sm font-bold text-theme-text-accent text-center">
						Shrine's Fires
					</h3>
					{shrineFires.map((fire) => {
						return (
							<div key={fire.text} className="flex items-start gap-2 text-left">
								<input
									id={`fire-fire-${fire.text}`}
									type="checkbox"
									checked={fire.marked}
									disabled={!editable}
									onChange={(e) =>
										onToggleShrineFire(fire.text, e.target.checked)
									}
								/>
								<label
									className={`text-xs ${editable ? "cursor-pointer" : ""}`}
									htmlFor={`fire-fire-${fire.text}`}
								>
									{fire.text}
								</label>
							</div>
						);
					})}
				</div>
			)}
			{otherFiresAvailable && (
				<div className="col-span-2 text-sm">
					<p className="text-center italic text-theme-text-muted">
						There are also Anchoress Fires available:
					</p>
					{Object.entries(otherFiresAvailable).map(([key, value]) => {
						return (
							<div key={key} className="text-left">
								The Fires of{" "}
								<strong>
									{anchoresses[key as keyof typeof anchoresses].name}
								</strong>{" "}
								({value} Remaining)
							</div>
						);
					})}
					<p className="text-center italic text-theme-text-muted">
						Stoke these Fires on the Mourning Tower tab.
					</p>
				</div>
			)}
		</div>
	);
}

const HowlingTroubadourBoxes = ({ character }: { character: Character }) => {
	const {
		gameState,
		updateGameState,
		user: { id },
	} = useGame();
	const editable =
		id === character.playerId &&
		character.fireToCome["The Tinder Arch"] === true;

	const onToggle = (checked: boolean) => {
		updateGameState({
			players: gameState.players.map((player) =>
				player.id === character.playerId
					? {
							...player,
							character: {
								...character,
								coreMoveState: {
									...character.coreMoveState,
									tinderBoxes: checked ? tinderBoxes + 1 : tinderBoxes - 1,
								},
							},
						}
					: player,
			),
		});
	};

	if (character.coreMoveState.type !== "howling-troubadour") return null;
	const { tinderBoxes } = character.coreMoveState;
	return (
		<div className="flex flex-col items-center justify-center gap-2 text-left">
			<div className="flex justify-center items-center gap-2">
				{Array.from({ length: 3 }).map((_, index) => {
					return (
						// biome-ignore lint/suspicious/noArrayIndexKey: just boxes
						<div key={index} className="flex items-start gap-2 text-left">
							<input
								type="checkbox"
								checked={tinderBoxes > index}
								disabled={!editable}
								onChange={(e) => onToggle(e.target.checked)}
							/>
						</div>
					);
				})}
			</div>
			<p>
				When all three boxes are marked, tell the Keeper they can now force you
				and all other Embers—no matter where they are—into a struggle with Sun
				Mask as a reaction.
			</p>
		</div>
	);
};

const calcAnchoressFires = (anchoresses: Record<string, Anchoress>) => {
	const availableFires: Record<string, number> = {};
	for (const [key, value] of Object.entries(anchoresses)) {
		if (value.state !== "fires") continue;

		for (const fire of value.fires) {
			if (fire !== 0) continue;
			availableFires[key] = (availableFires[key] || 0) + 1;
		}
	}
	if (Object.keys(availableFires).length === 0) return null;
	return availableFires;
};

const fireToComeHasNarration = (
	playbook: playbookKey,
	fireKey: fireToComeKey,
) => {
	const playbooksWithNarrations = [
		"crowns-pearl",
		"hallowed-heart",
		"howling-troubadour",
		"nameless",
	];
	if (!playbooksWithNarrations.includes(playbook)) return false;
	if (playbook === "crowns-pearl") {
		if (fireKey === "The Tinder Arch") return true;
		if (fireKey === "The Hearth's Fuel") return true;
		return false;
	}
	if (playbook === "hallowed-heart") {
		if (fireKey === "The Hearth's Fuel") return true;
		return false;
	}
	if (playbook === "howling-troubadour") {
		if (fireKey === "The Hearth's Fuel") return true;
		return false;
	}
	if (playbook === "nameless") {
		if (fireKey === "The Hearth's Fuel") return true;
		return false;
	}
};
