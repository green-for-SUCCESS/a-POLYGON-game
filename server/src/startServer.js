// Shared startup for both services (Main Mode: src/index.js, FFA:
// src/ffa-index.js). Each service is its own Node process with its own
// Colyseus server, rooms, simulation loop and environment; nothing here is
// shared at runtime, so a crash or outage of one cannot stop the other.

import { listen } from "@colyseus/tools";
import { matchMaker } from "colyseus";
import { markReady, setServiceMode } from "./serverStatus.js";
import { ROOM_NAMES, GAME_MODES, normalizeGameMode } from "../../shared-data/GameModes.js";

export async function startServer(app, modeInput) {
    const mode = normalizeGameMode(modeInput);
    const tag = `[${mode}-server]`;
    setServiceMode(mode);

    console.log(`${tag} Starting (pid ${process.pid}, NODE_ENV=${process.env.NODE_ENV || "development"}, room type "${ROOM_NAMES[mode]}").`);

    // A stray rejected promise (e.g. a failed Firebase Admin call somewhere
    // nobody awaited) used to terminate the whole process under Node's
    // default policy, dropping every player. Log it and keep serving.
    process.on("unhandledRejection", (reason) => {
        console.error(`${tag} Unhandled promise rejection:`, reason instanceof Error ? reason.stack : reason);
    });

    // Colyseus already handles a genuinely uncaught exception: it shuts the
    // server down gracefully and exits non-zero, and Render restarts it.
    // This only adds a clear log line; it must not exit itself, or it would
    // cut that graceful shutdown short. (Room code doesn't get here:
    // BattleRoom.onUncaughtException contains errors in ticks, message
    // handlers and lifecycle hooks and keeps the room running.)
    process.on("uncaughtException", (error) => {
        console.error(`${tag} Uncaught exception:`, error?.stack || error);
    });

    // Render sends SIGTERM on deploys/restarts; Colyseus then disconnects
    // clients and disposes rooms (which flushes pending server-side XP
    // saves, see BattleRoom.onDispose) before exiting.
    for (const signal of ["SIGTERM", "SIGINT"]) {
        process.once(signal, () => console.log(`${tag} ${signal} received: shutting down gracefully.`));
    }
    process.once("exit", (code) => console.log(`${tag} Process exiting (code ${code}).`));

    // Listens on PORT (set by Render) or 2567 locally.
    await listen(app);
    console.log(`${tag} Listening on port ${process.env.PORT || 2567}.`);

    try {
        if (mode === GAME_MODES.MAIN) {
            // The main world must be simulating from the moment the server
            // boots, not only once a player shows up. BattleRoom disables
            // autoDispose for it, so this one room lives for the process's
            // lifetime. listen() already accepts connections, so a join that
            // arrived meanwhile may have created it; don't create a second.
            const name = ROOM_NAMES[GAME_MODES.MAIN];
            const existing = await matchMaker.query({ name });
            if (existing.length === 0) {
                await matchMaker.createRoom(name, {});
            }
            console.log(`${tag} Main world room is running.`);
        }
        // FFA arenas are created on demand by matchmaking and disposed when
        // empty, so there is nothing to pre-create.

        markReady();
        console.log(`${tag} Ready.`);
    } catch (error) {
        // /health keeps reporting 503 ("starting"), and the process exits so
        // the host restarts it instead of serving without its world.
        console.error(`${tag} Initialization failed:`, error?.stack || error);
        process.exit(1);
    }
}
