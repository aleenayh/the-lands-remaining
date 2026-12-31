import type { playbookKey } from "../../types";
import { ReactComponent as CandleBearerIcon } from "./candlebearer.svg";
import { ReactComponent as CrownsPearlIcon } from "./crownspearl.svg";
import { ReactComponent as CruxDruidIcon } from "./cruxdruid.svg";
import { ReactComponent as CustomIcon } from "./custom.svg";
import { ReactComponent as FamisherIcon } from "./famisher.svg";
import { ReactComponent as HallowedIcon } from "./hallowed.svg";
import { ReactComponent as LockAndKeyIcon } from "./lockkey.svg";
import { ReactComponent as NamelessIcon } from "./nameless.svg";
import { ReactComponent as SkyknightIcon } from "./skyknight.svg";
import { ReactComponent as TroubadourIcon } from "./troubadour.svg";

export function getIconFor(character: playbookKey) {
	switch (character) {
		case "candle-bearer":
			return <CandleBearerIcon />;
		case "crowns-pearl":
			return <CrownsPearlIcon />;
		case "crux-druid":
			return <CruxDruidIcon />;
		case "custom":
			return <CustomIcon />;
		case "famisher":
			return <FamisherIcon />;
		case "hallowed-heart":
			return <HallowedIcon />;
		case "howling-troubadour":
			return <TroubadourIcon />;
		case "lock-and-key":
			return <LockAndKeyIcon />;
		case "nameless":
			return <NamelessIcon />;
		case "skynight":
			return <SkyknightIcon />;
	}
}
