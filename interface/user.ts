import { Platforms } from "../enum/platforms";
import { RubikaInDatabase } from "./rubika";
import { EitaaInDatabase } from "./eitaa";

export interface UserInDatabase {
    name: string;
    platforms: Platforms[]; // string
    wallet: number;
    coins: number;
    is_ban: boolean;
    rubika?: RubikaInDatabase; // string
    eitaa?: EitaaInDatabase; // string
}