export const BOARD_HALF_WIDTH = 360;
const FIRST_FRUITS = [0, 0, 1, 2, 2, 3];

// The original RandomInteger(0, 5) uses an exclusive upper bound.
export function nextFruitIndex(dropCount, random = Math.random) {
  return dropCount < FIRST_FRUITS.length
    ? FIRST_FRUITS[dropCount]
    : Math.floor(random() * 5);
}

export function clampFruitX(x, width, halfWidth = BOARD_HALF_WIDTH) {
  const limit = Math.max(0, halfWidth - width / 2);
  return Math.max(-limit, Math.min(limit, x));
}

export function highestFruitTop(fruits, emptyHeight = -1200) {
  if (!fruits.length) return emptyHeight;
  return fruits.reduce((highest, fruit) => Math.max(highest, fruit.y + fruit.width / 2), -Infinity);
}

export function touchId(event) {
  return event.getID?.() ?? event.touch?.getID?.() ?? 0;
}

// Reserve both fruit components before the physics callback starts a merge.
// A third fruit contacting either one during the animation cannot score twice.
export function reserveFruitMerge(first, second) {
  if (!first || !second || first === second || first.merging || second.merging) return false;
  const level = first.fruitNumber;
  if (!Number.isInteger(level) || level < 0 || level > 9 || level !== second.fruitNumber) return false;
  first.merging = true;
  second.merging = true;
  return true;
}
