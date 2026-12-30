import { type ChangeEvent, useId, useState } from "react";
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

					{/* <div>
						<input
							type="radio"
							id={`start+${id}`}
							name="view"
							value="start"
							onChange={handleChangeView}
							checked={view === "start"}
						/>
						<label htmlFor="start">Start of Session</label>
					</div> */}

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
				{characters.length > 0 ? (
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
				) : (
					<div className="h-full flex md:hidden justify-center items-center py-10">
						<CopyInvite />
					</div>
				)}
			</div>
		</DecorativeBorder>
	);
}

function Divider() {
	return <div className="bg-theme-border h-px w-full my-1 " />;
}

//TODO
// function StartOfSession() {
// 	const { gameState } = useGame();
// 	const mysteries = gameState.mysteries;

// 	const outstandingFireNarrations = false; //TODO
// 	const startSessionMoves = []; //TODO

// 	return (
// 		<div className="w-full flex flex-col gap-2 justify-start items-start text-left">
// 			<ol className="list-inside mx-2 px-2">
// 				<li>
// 					{outstandingFireNarrations
// 						? "TODO: OLD FIRE PROMPTS"
// 						: "There are no Fire prompts to resolve."}
// 				</li>
// 				<li>
// 					{mysteries.length > 0 ? (
// 						<p className="inline ">
// 							Review active mysteries:{" "}
// 							{mysteries.map((m) => m.title).join("; ")}
// 						</p>
// 					) : (
// 						<p>There are no active Mysteries to review.</p>
// 					)}
// 				</li>
// 				<li>
// 					Review each player's Conditions and ask if there are any particular
// 					moves or moments they’d like to see in play this session.
// 				</li>
// 				<li>Players may mark new End of Session questions.</li>
// 				<li>
// 					{startSessionMoves.length > 0
// 						? "TODO: start of session moves"
// 						: "There are no moves that trigger at start of session."}
// 				</li>
// 				<li>
// 					{mysteries.length >= 3
// 						? "There are at least three active Mysteries."
// 						: "Introduce a new Mystery."}
// 				</li>
// 			</ol>
// 		</div>
// 	);
// }
