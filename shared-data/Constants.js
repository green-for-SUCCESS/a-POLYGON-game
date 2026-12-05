// =========================================================
// ADJUSTABLE GAME SETTINGS
// =========================================================

export const SETTINGS = {

    // ---------------- WORLD ----------------
    WORLD_WIDTH: 25000,
    WORLD_HEIGHT: 2080,
    GRAVITY: 2000,

    // Arcade physics only tests AABB overlap once per step; if a body would
    // travel further than the ground/platform thickness in one step, it can
    // tunnel straight through. A higher fixed-step rate keeps per-step travel
    // small regardless of velocity. Used by both the headless World and the
    // client's Phaser game config (see Game.js), so both agree.
    PHYSICS_FPS: 240,
    // Server only: the most simulated time one tick may catch up on (see
    // HeadlessGame.update). Normal ticks are ~16.7ms; this only matters
    // after a stall, where it stops a slow tick from snowballing.
    MAX_PHYSICS_CATCHUP_MS: 100,

    // ---------------- ENTITIES ----------------
    ENTITY_SPAWN_HEIGHT: 1800,

    // ---------------- PLAYER ----------------
    PLAYER_SIZE: 50,
    PLAYER_START_X: 100,

    PLAYER_MASS: 1,
    PLAYER_MOVE_FORCE: 300,
    PLAYER_HORIZONTAL_DRAG_COEFFICIENT: 0.4,
    PLAYER_VERTICAL_DRAG_COEFFICIENT: 0.015,
    PLAYER_FASTFALL_SPEED: 3000,
    JUMP_STRENGTH: -1250,

    PLAYER_RESPAWN_DELAY: 3000,
    PLAYER_RESPAWN_FREEZE_DELAY: 1000,

    // ---------------- SPIKES ----------------
    SPIKE_DAMAGE: 50,
    SPIKE_KNOCKBACK: 4000,

    // ---------------- ZONES ----------------
    SPAWN_ZONE_WIDTH: 500,

    // Combat zones, in order (zone 1 = nearest spawn). All per-zone tuning
    // lives here; Zones.js builds the zones from it.
    //
    // Living enemies that ORIGINATED in a zone (counted by where they
    // spawned, not where they are now). Map-wide, not per player.
    ZONE_ENEMY_CAP: 50,
    // Spawn chance per second grows only slightly from zone to zone
    // (linear): zone i spawns at BASE + PER_ZONE * (i - 1).
    ZONE_SPAWN_CHANCE_BASE: 0.35,
    ZONE_SPAWN_CHANCE_PER_ZONE: 0.05,
    // [min, max] rarity an enemy spawned in each zone starts with.
    ZONE_RARITY_RANGES: [[1, 3], [3, 6], [6, 9], [9, 12]],

    // ---------------- ENEMY RARITY / SHAPE ----------------
    // Highest ordinary rarity. Zone spawns roll from the zone's minimum and
    // step up one rarity at a time with ENEMY_RARITY_UPGRADE_CHANCE, never
    // past the zone's maximum.
    ENEMY_RARITY_MAX: 12,
    ENEMY_RARITY_UPGRADE_CHANCE: 0.25,
    // The boss rarity. Only an enemy that rolled ENEMY_RARITY_MAX can become
    // one, with this chance, and only while no other boss is alive.
    ENEMY_BOSS_RARITY: 13,
    ENEMY_BOSS_CHANCE: 0.001,
    // The boss applies each stat "growth per rarity" constant this many more
    // times than rarity 12 (health, damage, mass, move force), but the XP
    // growth constant only ENEMY_BOSS_XP_STEPS more times.
    ENEMY_BOSS_STAT_STEPS: 5,
    ENEMY_BOSS_XP_STEPS: 2,
    // Shared boss credit: everyone who dealt at least MIN_SHARE of the boss's
    // max health gets the full boss XP; anyone above BONUS_SHARE gets it
    // multiplied by ENEMY_XP_GROWTH ^ BONUS_XP_STEPS.
    BOSS_REWARD_MIN_SHARE: 0.05,
    BOSS_REWARD_BONUS_SHARE: 0.5,
    BOSS_REWARD_BONUS_XP_STEPS: 3,
    // Client only: the boss health bar shows while your player is within
    // this many pixels of the live boss.
    BOSS_HEALTH_BAR_RANGE: 1500,
    ENEMY_SIDE_LENGTH: 50,

    // ---------------- ENEMY STATS ----------------
    ENEMY_BASE_HEALTH: 8,
    ENEMY_HEALTH_GROWTH: 2.5,
    ENEMY_BASE_DAMAGE: 1,
    ENEMY_DAMAGE_GROWTH: 2.5,
    ENEMY_BASE_XP: 2,
    ENEMY_XP_GROWTH: 5,

    // ---------------- SPAWNING ----------------
    MAX_ENEMIES: 1000,

    // ---------------- ENEMY AI ----------------
    // Enemy movement uses the player's force/mass/drag model (see Movement.js).
    // Movement force and drag match the player's (same model, same units); mass is
    // the rarity-scaled property: mass = ENEMY_BASE_MASS * ENEMY_MASS_GROWTH ** rarity.
    // Terminal speed = force / (mass * drag) -> heavier enemies are slower AND harder to knock back.
    ENEMY_BASE_MASS: 1,
    ENEMY_MASS_GROWTH: 2.5,
    ENEMY_BASE_MOVE_FORCE: 400,
    ENEMY_MOVE_FORCE_GROWTH: 2.5,
    ENEMY_HORIZONTAL_DRAG_COEFFICIENT: 0.4,
    // Small on purpose (mirrors PLAYER_VERTICAL_DRAG_COEFFICIENT): only caps
    // terminal fall speed a little and bleeds off vertical knockback over time.
    // Gravity still dominates; this never blocks a fall or a knockback pop.
    ENEMY_VERTICAL_DRAG_COEFFICIENT: 0.015,
    // Fraction of full move force used while patrolling (chasing uses full force).
    ENEMY_PATROL_FORCE_SCALE: 0.27,

    ENEMY_FRONT_RANGE: 600,
    ENEMY_BACK_RANGE: 200,

    ENEMY_PATROL_DECISION_MIN: 500,
    ENEMY_PATROL_DECISION_MAX: 2000,
    ENEMY_PATROL_MOVE_CHANCE: 0.6,

    ENEMY_VISION_STEP: 8,

    ENEMY_ATTACK_RANGE: 150,
    ENEMY_ATTACK_SWEEP: 90,      // degrees
    ENEMY_ATTACK_DELAY: 100,     // ms
    ENEMY_ATTACK_COOLDOWN: 300, // ms
    ENEMY_ATTACK_DURATION: 150,
    ENEMY_KNOCKBACK: 1000,

    // ---------------- PLAYER PROGRESSION ----------------
    LEVEL_XP_BASE: 100,
    LEVEL_XP_GROWTH: 1.25,

    // XP caps, as powers of ten (see XPMath.js). Ordinary gameplay rewards
    // stop at 10^XP_REGULAR_CAP_EXPONENT; developer commands can go up to
    // 10^XP_DEV_CAP_EXPONENT, the ceiling for any XP value.
    XP_REGULAR_CAP_EXPONENT: 50,
    XP_DEV_CAP_EXPONENT: 250,

    PLAYER_BASE_MAX_HEALTH: 20,
    PLAYER_HEALTH_GROWTH: 1.05,

    // Passive regeneration (server-authoritative, see server/src/headless/
    // PlayerHealth.js): after this long without taking damage, heal at the
    // base rate. Deliberately not scaled by level.
    PLAYER_REGEN_DELAY: 3000, // ms without damage before healing starts
    PLAYER_REGEN_RATE: 2,     // HP per second
    PLAYER_BASE_DAMAGE: 5,
    PLAYER_DAMAGE_GROWTH: 1.05,

    // ---------------- FASTFALL ----------------
    PLAYER_FASTFALL_DAMAGE: 16,
    PLAYER_FASTFALL_DAMAGE_GROWTH: 1.05,
    PLAYER_FASTFALL_RADIUS: 180,
    PLAYER_FASTFALL_KNOCKBACK: 1500,
    PLAYER_FASTFALL_KNOCKBACK_GROWTH: 1.08,
    PLAYER_FASTFALL_STUN: 1500,

    // Fixed base gameplay value — does NOT scale with player level.
    // Future items may reduce the effective cooldown (see getFastfallCooldown in Combat.js),
    // but never below PLAYER_FASTFALL_MIN_COOLDOWN.
    PLAYER_FASTFALL_COOLDOWN: 3000,
    PLAYER_FASTFALL_MIN_COOLDOWN: 0,

    // ---------------- PLAYER SLASH ----------------
    PLAYER_SLASH_RANGE: 140,
    PLAYER_SLASH_ARC: 40,        // degrees — much narrower than ENEMY_ATTACK_SWEEP
    PLAYER_SLASH_COOLDOWN: 350,  // ms
    PLAYER_SLASH_KNOCKBACK: 1000,
    PLAYER_SLASH_VISUAL_DURATION: 120, // ms, client-side placeholder visual only

    // ---------------- FREE-FOR-ALL (PvP) ----------------
    // XP for defeating another player in FFA, added to the killer's
    // persistent XP: this much per level of the victim (a level-1 victim
    // gives 100). The victim keeps their XP. Based on level rather than a
    // share of the victim's XP so rewards can't compound.
    FFA_KILL_XP_PER_VICTIM_LEVEL: 100,
    // Killing the same player again within this window pays nothing.
    FFA_REPEAT_KILL_COOLDOWN: 30000, // ms
    // A death that wasn't a direct lethal hit (e.g. pressing SUICIDE or
    // touching spikes while losing a fight) still credits the last player
    // who damaged the victim, if that hit was this recent.
    FFA_KILL_CREDIT_WINDOW: 5000, // ms

    // ---------------- CHECKPOINT ----------------
    CHECKPOINT_SIZE: 32,
    CHECKPOINT_STORAGE_KEY: 'variable.lastCheckpoint',

    // ---------------- CAMERA ----------------
    CAMERA_LERP_X: 0.15,
    CAMERA_LERP_Y: 0.25,

    CAMERA_DEADZONE_X: 0.25,
    CAMERA_DEADZONE_Y: 0.5,

    // ---------------- TEXTURE SCALE ----------------
    BLOCK_SCALE: 0.0625,

    // ---------------- HEALTH (legacy alias) ----------------
    PLAYER_MAX_HEALTH: 40,
    PLAYER_DAMAGE_COOLDOWN: 1000,

    // ---------------- DEBUG ----------------
    DEBUG_ENEMY_ATTACKS: true,
};

export const ENEMY_STATE = {
    IDLE: 0,
    WINDUP: 1,
    ATTACK: 2,
    COOLDOWN: 3
};

// THE rarity -> color mapping (one per rarity 0..ENEMY_BOSS_RARITY; the
// last is the boss). Enemy textures are drawn white and tinted with exactly
// this color, so every enemy of a rarity looks the same everywhere.
export const ENEMY_RARITY_COLORS = [
    0xff4444, // 0
    0xffaa33, // 1
    0x44dd66, // 2
    0x4488ff, // 3
    0xcc55ff, // 4
    0x33dddd, // 5
    0xffdd33, // 6
    0xff66aa, // 7
    0x8866ff, // 8
    0x99ee33, // 9
    0xff7733, // 10
    0x3366cc, // 11
    0xdddddd, // 12
    0xff22ff, // 13 boss (distinct magenta)
];
