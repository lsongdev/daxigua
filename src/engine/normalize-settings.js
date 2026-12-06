// Creator stores asset references as integer indexes in release exports.
export function normalizeSettings(source) {
  const settings = JSON.parse(JSON.stringify(source));
  if (settings.debug) return settings;

  const uuid = id => settings.uuids[id] || id;
  for (const [mount, entries] of Object.entries(settings.rawAssets || {})) {
    settings.rawAssets[mount] = Object.fromEntries(
      Object.entries(entries).map(([id, entry]) => {
        if (typeof entry[1] === 'number') entry[1] = settings.assetTypes[entry[1]];
        return [uuid(id), entry];
      })
    );
  }
  for (const scene of settings.scenes || []) {
    if (typeof scene.uuid === 'number') scene.uuid = uuid(scene.uuid);
  }
  for (const [key, ids] of Object.entries(settings.packedAssets || {})) {
    settings.packedAssets[key] = ids.map(id => typeof id === 'number' ? uuid(id) : id);
  }
  for (const subpackage of Object.values(settings.subpackages || {})) {
    if (subpackage.uuids) {
      subpackage.uuids = subpackage.uuids.map(id => typeof id === 'number' ? uuid(id) : id);
    }
  }
  return settings;
}
