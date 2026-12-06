# 合成大西瓜

A browser game using the existing Cocos Creator 2.x engine, scenes, prefabs and assets. No bundler or runtime npm dependencies.

## Development

Serve the repository root over HTTP, e.g. `python3 -m http.server 8000`, then open http://localhost:8000. Native ES modules require HTTP rather than file://.

Run `npm test` and `npm run check` with Node.js 22.

## Structure

- `src/main.js`: browser and engine startup.
- `src/engine/`: exported Creator settings and asset-reference normalization.
- `src/ui/`: browser loading UI.
- `src/game/`: shared game state, persistence and pure fruit rules.
- `src/components/`: extracted Creator component registration adapters (data, input, audio, pools and resources).
- `src/legacy/project.js`: transitional game module registry; initialized after Cocos startup.
- `js/cocos2d-js-min.js`, `res/`: original engine and assets.

## Migration plan

1. Done: browser startup and configuration moved to native ESM; scene registration order retained.
2. Done: game state, persistence and input rules extracted; data and input components now have separate ESM files.
3. Migrate Cocos components in dependency order (data/audio/pools, input, fruit/physics, UI), retaining class names, RF UUIDs and serialized fields.
4. Remove unused legacy modules only after checking scene/prefab references and real gameplay.

The repository contains an exported game rather than the original Creator editor project. Do not regenerate UUIDs or rename serialized properties without updating assets. Verify startup, drag/drop, merges, restart, best score and mobile layout in a browser after each component migration.

## Legacy cleanup

Removed 20 unused modules after checking all 11 exported JSON assets for component UUIDs and names, and scanning references in retained modules and extracted components:

- `AniTools`
- `AutoDestroy`
- `KnifeCollision`
- `NewAttribute`
- `PhysicsParticle`
- `RenderWater`
- `RotateAround`
- `Shake`
- `Stack`
- `Toast`
- `ToolsJs`
- `WallUpdate`
- `bfPrefabJs`
- `peaCannonAI`
- `resArr`
- `startGameJs`
- `startPanel`
- `wineObsmove`
- `winerCollision`
- `gameOverJs`

The effect helpers `AddScore`, `EffectSprite`, `RandomFly` and `SpriteManager` remain because `EffectCenter` references them. `Rocker` and `linkHttpIconJs` remain because serialized assets reference their UUIDs. No serialized assets or engine code were changed. The asset registration test guards against accidentally removing required Creator components in future migrations.

## Manager migration

AudioManager, PoolManager, DynamicLoad and SpriteManager are independent ESM components. Their original RF UUIDs, public method names and serialized fields remain unchanged. Audio playback ignores missing clips; pooled nodes are cleared when their owning scene manager is destroyed.

## Install / offline play

Open the game over HTTPS (or localhost). On iPhone/iPad, use Safari → Share → Add to Home Screen. On supporting desktop or Android browsers, use Install app or Add to Home screen. The installed game uses standalone display and a dedicated watermelon icon. No account is needed.

The service worker precaches all runtime scripts and existing game assets. After the first successful online session and completion of cache installation, closing and reopening the app allows offline play. New versions activate when old controlled tabs/windows close, rather than interrupting a game. Bump the worker VERSION and update its FILES list when changing runtime files. Service worker registration failures do not prevent online gameplay.

### Full-bleed mobile appearance

The page background extends the game's yellow sky and brown floor into the iOS safe areas and any spare vertical space. Desktop retains a centered 480px maximum game column. The Cocos frame, serialized scene and collision geometry are not stretched or changed. The iOS translucent status bar remains controlled by the operating system.

## Core gameplay migration

`GameFunction` and `fruitData` now have separate ESM registration adapters. Their scene UUIDs, serialized fields, physics settings and fruit tiers remain unchanged. The round-end cascade snapshots fruit nodes and uses the scene component scheduler rather than raw timers. A pairwise merge reservation prevents overlapping physics contacts from consuming the same fruit twice; the final watermelon animation no longer re-enables input after a round has ended. The existing particle animations keep their timing, with per-node callback capture corrected.

## Advertising removal

The game loads the local Creator scene directly and restarts locally, without advertising callbacks or legacy score/network endpoints. The promotional chest (which had been repurposed as a random fruit reroll), more-games and banner nodes are inactive and their click handlers removed. Removed the standalone promotional icon prefab and its settings/cache entries. Packed scene node indices and shared sprite atlases are retained to avoid breaking unrelated serialized references. Local high-score persistence and normal watermelon celebration remain intact.

## iOS standalone viewport

The game uses the default iOS status bar style instead of black-translucent, keeps top/side safe-area insets for the playable canvas and fills exposed bottom space with the scene floor color. Loading uses a white document background until the scene is ready. Standalone apps use 100vh rather than 100dvh; ordinary browser tabs keep dynamic sizing. Creator's legacy viewport-meta adjustment is disabled to preserve the HTML viewport declaration. Previously installed iOS apps may retain their original status bar configuration until reinstalled.

The gameplay chest has been restored as an offline fruit reroll, with its original six-tier random range. Its node, handler and sprite fields are named for gameplay rather than advertising. No promotional service was restored.
