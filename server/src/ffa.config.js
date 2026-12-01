// Free-for-All service configuration (a separate Render service; started by
// src/ffa-index.js / `npm run start:ffa`). Registers only the FFA room.
import { createAppConfig } from "./serverConfig.js";
import { GAME_MODES } from "../../shared-data/GameModes.js";

export default createAppConfig(GAME_MODES.FFA);
