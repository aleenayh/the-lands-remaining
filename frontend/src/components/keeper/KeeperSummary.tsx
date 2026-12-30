import { type ChangeEvent, ChangeEventHandler, useId, useState } from "react";
import { useGame } from "../../context/GameContext";
import { Cinders } from "../playbooks/sharedComponents/Cinders";
import { Conditions } from "../playbooks/sharedComponents/Conditions";
import { PlayerPill } from "../playbooks/sharedComponents/PlayerPill";
import { Questions } from "../playbooks/sharedComponents/Questions";
import type { Character } from "../playbooks/types";
import { CopyInvite } from "../settings/GameInfo";
import { DecorativeBorder } from "../shared/DecorativeBorder";
import { DiceIndicator } from "../shared/Dice";

export function KeeperSummary() {
	const { gameState } = useGame();
	const characters = gameState.players
		.map((player) => player.character)
		.filter((character): character is Character => character !== null);
	const [view, setActiveView] = useState<"start" | "conditions" | "questions">(
		"conditions",
	);
	const handleChangeView = (e: ChangeEvent<HTMLInputElement>) => {
		setActiveView(e.target.value as "start" | "conditions" | "questions");
	};
	const id = useId();

	return (
		<DecorativeBorder className="mb-10 pb-10">
			<div className="overflow-y-auto h-full w-full flex-1 flex flex-col gap-2">
				<h2 className="text-lg">Overview</h2>
				<fieldset className="border border-theme-border w-full flex gap-6 justify-center items-center">
					<legend className="px-2">View</legend>

					<div>
						<input
							type="radio"
							id={`start+${id}`}
							name="view"
							value="start"
							onChange={handleChangeView}
							checked={view === "start"}
						/>
						<label htmlFor="start">Start of Session</label>
					</div>

					<div>
						<input
							type="radio"
							id={`conditions+${id}`}
							name="view"
							value="conditions"
							onChange={handleChangeView}
							checked={view === "conditions"}
						/>
						<label htmlFor="conditions">Conditions & Cinders</label>
					</div>

					<div>
						<input
							type="radio"
							id={`questions+${id}`}
							name="view"
							value="questions"
							onChange={handleChangeView}
							checked={view === "questions"}
						/>
						<label htmlFor="questions">End of Session Questions</label>
					</div>
				</fieldset>

				{view === "start" ? (
					<StartOfSession />
				) : (
					<div className="flex-1 grid grid-cols-2 gap-2">
						{characters.map((character) => (
							<div
								key={character.playerId}
								className="border-2 border-theme-border-accent bg-theme-bg-primary rounded-lg p-4 relative"
							>
								<div className="absolute top-2 left-2">
									<DiceIndicator playerId={character.playerId} />
								</div>
								<div className="flex ml-4 items-start">
									<h2 className="text-md whitespace-normal text-balance mx-auto max-w-[90%]">
										{character.name}
									</h2>
									<PlayerPill playerId={character.playerId} />
								</div>
								<Divider />
								{view === "conditions" && (
									<>
										<h4 className="text-sm">Conditions</h4>
										<Conditions character={character} />
										{Object.values(character.cinders).includes(true) && (
											<>
												<Divider />
												<h4 className="text-sm">Marked Cinders</h4>
												<Cinders character={character} markedOnly />
											</>
										)}
									</>
								)}
								{view === "questions" && <Questions character={character} />}
							</div>
						))}
					</div>
				)}
			</div>
		</DecorativeBorder>
	);
}

function Divider() {
	return <div className="bg-theme-border h-px w-full my-1 " />;
}

type Narration = {
	playerName: string;
	id: string;
	narrations: string[];
};

function StartOfSession() {
	const { gameState, updateGameState } = useGame();
	const mysteries = gameState.mysteries;
	let markedNarrations: Narration[] = [];

	const outstandingFireNarrations: Narration[] = [];
	for (const player of gameState.players) {
		if (player.character?.outstandingNarrations) {
			outstandingFireNarrations.push({
				playerName: player.character.name,
				id: player.id,
				narrations: player.character.outstandingNarrations,
			});
		}
	}
	//TODO revisit if other start of session moves added
	const startSessionMoves = gameState.players.find(
		(p) => p.character?.playbook === "howling-troubadour",
	)
		? ["In Service of the Wolf King"]
		: [];

	const toggleNarration = (
		e: ChangeEvent<HTMLInputElement>,
		narration: Narration,
		text: string,
	) => {
		const playerItem = markedNarrations.find((nar) => nar.id === narration.id);

		if (e.target.checked) {
			if (playerItem) {
				markedNarrations = markedNarrations.map((nar) =>
					nar.id === narration.id
						? { ...nar, narrations: [...nar.narrations, text] }
						: nar,
				);
			} else {
				markedNarrations.push({
					id: narration.id,
					playerName: narration.playerName,
					narrations: [text],
				});
			}
		} else {
			markedNarrations = markedNarrations.map((nar) =>
				nar.id === narration.id
					? {
							...nar,
							narrations: [...nar.narrations.filter((item) => item !== text)],
						}
					: nar,
			);
		}
	};

	const clearOutstandingNarrations = () => {
		let revisedPlayers = gameState.players;
		for (const narration of markedNarrations) {
			const outstandingNarrations: string[] | undefined = gameState.players
				.find((p) => p.id === narration.id)
				?.character?.outstandingNarrations?.filter(
					(item) => !narration.narrations.includes(item),
				);

			revisedPlayers = revisedPlayers.map((player) =>
				player.id === narration.id && player.character
					? {
							...player,
							character: {
								...player.character,
								outstandingNarrations,
							},
						}
					: player,
			);
		}
		updateGameState({
			...gameState,
			players: revisedPlayers,
		});
	};

	return (
		<div className="w-full flex flex-col gap-2 justify-start items-start text-left">
			<ol className="list-inside mx-2 px-2">
				<li>
					{outstandingFireNarrations
						? "Narrate prompts from stoking the fire:"
						: "There are no Fire prompts to resolve."}
					<ul className="pl-4 list-none">
						{outstandingFireNarrations.map((item) => (
							<li key={item.id}>
								<div className="font-bold underline">{item.playerName}</div>
								{item.narrations.map((n) => (
									<div key={`narration-prompt-${n}`} className="ml-2">
										<input
											type="checkbox"
											onChange={(e) => toggleNarration(e, item, n)}
										/>
										{n}
									</div>
								))}
							</li>
						))}
					</ul>
				</li>
				<li>
					{mysteries.length > 0 ? (
						<p className="inline ">
							Review active mysteries:{" "}
							{mysteries.map((m) => m.title).join("; ")}
						</p>
					) : (
						<p>There are no active Mysteries to review.</p>
					)}
				</li>
				<li>
					Review each player's Conditions and ask if there are any particular
					moves or moments they’d like to see in play this session.
				</li>
				<li>Players may mark new End of Session questions.</li>
				<li>
					{startSessionMoves.length > 0
						? `Address moves that trigger at start of session: ${startSessionMoves.join(", ")}`
						: "There are no moves that trigger at start of session."}
				</li>
				<li>
					{mysteries.length >= 3
						? "There are at least three active Mysteries."
						: "Introduce a new Mystery, until there are at least three active Mysteries."}
				</li>
			</ol>
			<button
				type="button"
				className="w-1/3 mx-auto bg-theme-bg-accent text-theme-text-accent border border-theme-border text-center p-2 hover:bg-theme-bg-secondary hover:text-theme-text-accent leading-2 flex flex-col overflow-clip"
				onClick={clearOutstandingNarrations}
			>
				Clear Marked Narrations
			</button>
		</div>
	);
}
