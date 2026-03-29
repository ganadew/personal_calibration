export const TART_RADIUS = 10;
export const TART_HEIGHT = 2;
export const CRUST_THICKNESS = 0.5;

export enum GameState {
  IDLE,
  INGREDIENT_SELECTED,
  PLACING_FRUIT,
  CREAM_SELECTED,
  PIPING_CREAM,
  COMPLETE,
}

export enum IngredientType {
  STRAWBERRY,
  BLUEBERRY,
  MUSCAT,
  CREAM_VANILLA,
  CREAM_CHOCO,
  CREAM_STRAWBERRY,
  CREAM_BLUEBERRY,
  CHOCO_PLATE,
}

export const INGREDIENT_COLORS = {
  [IngredientType.STRAWBERRY]: 0xff2222,
  [IngredientType.BLUEBERRY]: 0x222255,
  [IngredientType.MUSCAT]: 0x88cc44,
  [IngredientType.CREAM_VANILLA]: 0xffffff,
  [IngredientType.CREAM_CHOCO]: 0x3b2015,
  [IngredientType.CREAM_STRAWBERRY]: 0xffb6c1,
  [IngredientType.CREAM_BLUEBERRY]: 0x6a5acd,
  [IngredientType.CHOCO_PLATE]: 0x3b2015,
};
