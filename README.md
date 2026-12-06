# 合成大西瓜

A browser game using the existing Cocos Creator 2.x engine, scenes, prefabs and assets. No bundler or runtime npm dependencies.

## Development

Serve the repository root over HTTP, e.g. `python3 -m http.server 8000`, then open http://localhost:8000. Native ES modules require HTTP rather than file://.

Run `npm test` and `npm run check` with Node.js 22.

## Structure

- `src/main.js`: browser and engine startup.
- `src/engine/`: exported Creator settings and asset-reference normalization.
- `src/ui/`: browser loading UI.
- `src/legacy/project.js`: transitional game module registry; initialized after Cocos startup.
- `js/cocos2d-js-min.js`, `res/`: original engine and assets.

## Migration plan

1. Move browser startup and configuration to native ESM; preserve scene registration order.
2. Extract game state, persistence and input rules into readable modules with tests.
3. Migrate Cocos components in dependency order (data/audio/pools, input, fruit/physics, UI), retaining class names, RF UUIDs and serialized fields.
4. Remove unused legacy modules only after checking scene/prefab references and real gameplay.

The repository contains an exported game rather than the original Creator editor project. Do not regenerate UUIDs or rename serialized properties without updating assets. Verify startup, drag/drop, merges, restart, best score and mobile layout in a browser after each component migration.
