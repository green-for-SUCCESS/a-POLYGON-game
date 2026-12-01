/**
 * IMPORTANT:
 * ---------
 * Do not manually edit this file if you'd like to host your server on Colyseus Cloud
 *
 * If you're self-hosting (without Colyseus Cloud), you can manually
 * instantiate a Colyseus Server as documented here:
 *
 * See: https://docs.colyseus.io/server/api/#constructor-options
 */
// Must be the very first import: loads server/.env.* reliably regardless of
// the process's working directory, before anything below reads process.env
// (see loadEnv.js for why this is necessary and not redundant with
// @colyseus/tools's own env loading).
import "./loadEnv.js";

import app from "./app.config.js";
import { startServer } from "./startServer.js";
import { GAME_MODES } from "../../shared-data/GameModes.js";

// Main Mode service (the existing Render service, `npm start`). Registers
// only the Main Mode room; FFA runs as a separate service (src/ffa-index.js).
await startServer(app, GAME_MODES.MAIN);
