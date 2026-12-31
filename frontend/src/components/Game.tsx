import { useGame } from "../context/GameContext";
import { PlayerRole } from "../context/types";
import { ReactComponent as Logo } from "./assets/tlr-logo.svg";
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
		<h1 className="hidden md:flex text-2xl font-bold text-center text-theme-text-accent shrink-0 flex-col justify-evenly md:flex-row">
			<span className="flex-1 w-full text-md text-theme-text-primary flex justify-center items-baseline gap-2">
				<Logo className="hidden md:block h-10 w-auto" />
				Character Keeper
			</span>
			{user.role === PlayerRole.KEEPER && <KeeperPill />}
		</h1>
	);
}
