// Main Mode service configuration (the existing Render service; started by
// src/index.js / `npm start`). Registers only the Main Mode room.
// The FFA service has its own: src/ffa.config.js.
import { createAppConfig } from "./serverConfig.js";
import { GAME_MODES } from "../../shared-data/GameModes.js";

export default createAppConfig(GAME_MODES.MAIN);
