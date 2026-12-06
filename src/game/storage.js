const DEFAULTS = Object.freeze({
  isFirstPlay: true,
  score: 0,
  highScore: 0,
  goldCount: 0,
  playLevel: 1,
  maxFruitId: 2,
  successful: false,
  currentLevelInfo: null,
  playCount: 0,
  guideTime: 0
});

export function normalizePlayerData(data) {
  const result = { ...DEFAULTS };
  if (!data || typeof data !== 'object' || Array.isArray(data)) return result;
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    const value = data[key];
    if (typeof fallback === 'number') {
      if (Number.isSafeInteger(value) && value >= 0) result[key] = value;
    } else if (typeof fallback === 'boolean') {
      if (typeof value === 'boolean') result[key] = value;
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  result.playLevel = Math.max(1, result.playLevel);
  return result;
}

export function loadPlayerData(storage, gameName) {
  try {
    return normalizePlayerData(JSON.parse(storage.getItem(gameName + 'playerData11')));
  } catch {
    return normalizePlayerData(null);
  }
}

export function savePlayerData(storage, gameName, data) {
  try {
    storage.setItem(gameName + 'playerData11', JSON.stringify(normalizePlayerData(data)));
    return true;
  } catch {
    return false;
  }
}
