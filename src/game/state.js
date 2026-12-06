// Shared mutable state used by existing Cocos scene components.
export const gameConfig = {
  GameClubButton: null,
  GameScene: null,
  launchScene: null,
  Bros: null,
  caS: null,
  MAIN_MENU_NUM: 'Classic',
  gameScore: 0,
  standScore: 30,
  GAME_OVER_BOOL: true,
  publicGameBool: false,
  ranLinkData: null,
  recGameData: null,
  InfoData: null,
  endShow0: null,
  endShow1: null,
  endShow2: null,
  endShow3: null,
  infoGameName: null,
  showText: null,
  startText: null,
  moreGameText: null,
  playAgainText: null,
  playNum: 0,
  noTouchBool: true,
  returnRanNum(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }
};

export class PlayerInfo {
  static playerTouch = true;
  static score = 0;
  static knifeStatic = 'Idle';
  static knifeLR = 1;
  static GameUpdateCtrl = true;
  static playNum = 0;
  static tuoweiCtrl = false;
  static bgNumber = 0;
}
