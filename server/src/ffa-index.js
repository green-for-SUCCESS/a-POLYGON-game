// Free-for-All service entry point: deployed as its own Render Web Service
// (`npm run start:ffa` in server/). Registers only the FFA room type; it
// does not create or simulate the Main Mode world, and shares no runtime
// state with the Main Mode service (src/index.js). Persistent progression
// is shared the same way Main Mode does it: idempotent XP events saved to
// the player's Firestore account or guest save (see BattleRoom).

// Must be the very first import: loads server/.env.* before anything reads
// process.env. This service reads its OWN environment (its own DEV_SECRET,
// FIREBASE_SERVICE_ACCOUNT_JSON, ...); nothing is inherited from Main Mode.
import "./loadEnv.js";

import app from "./ffa.config.js";
import { startServer } from "./startServer.js";
import { GAME_MODES } from "../../shared-data/GameModes.js";

await startServer(app, GAME_MODES.FFA);
