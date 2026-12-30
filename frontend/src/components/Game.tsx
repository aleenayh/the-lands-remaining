import { useGame } from "../context/GameContext";
import { PlayerRole } from "../context/types";
import { ContentPane } from "./ContentPane";
import { MobileView } from "./Drawers";
import { KeeperPill } from "./keeper/KeeperPill";
import { CharacterOverview } from "./playbooks/CharacterOverview";

export function Game() {
	return (
		<div className="flex flex-col w-full h-full p-4 overflow-hidden">
			<HeaderRow />
			<div className="hidden md:flex w-full h-full p-4 overflow-hidden gap-2">
				<ContentPane />
				<CharacterOverview />
			</div>
			<MobileView />
		</div>
	);
}

function HeaderRow() {
	const { user } = useGame();

	return (
		<h1 className="text-2xl font-bold text-center text-theme-text-accent shrink-0 flex flex-col justify-evenly md:flex-row">
			<div className="w-0 h-0 md:w-1/3" />
			<span className="w-full md:w-2/3 text-md text-theme-text-primary flex justify-center">
				Character Keeper
			</span>
			{user.role === PlayerRole.KEEPER ? (
				<KeeperPill />
			) : (
				<div className="w-0 h-0 md:w-1/3" />
			)}
		</h1>
	);
}
