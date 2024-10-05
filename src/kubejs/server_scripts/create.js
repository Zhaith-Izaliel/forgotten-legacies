/**
 * Add a recipe for Create.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {String} type - The type of recipe.
 * @param {*} options - The options of the recipe, usually containing the ingredients and results.
 */
function addCreateRecipe(event, type, options) {
  const object = options;
  object.type = type;

  event.custom(object);
}

function processIngredientsWithCount(ingredients) {
  const processedIngredients = [];

  ingredients.forEach((item) => {
    if (item.count !== null) {
      const { count } = item;
      delete item.count;
      for (let i = 0; i < count; i++) {
        processedIngredients.push(item);
      }
      return;
    }

    processedIngredients.push(item);
  });

  return processedIngredients;
}

/**
 * Add Washing Recipe for Create.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {Array} ingredients - The array of ingredients.
 * @param {Array} results - The array of results.
 * @param {Number} processingTime - The processing time of the recipe in ticks.
 */
function addCrushingRecipe(event, ingredients, results, processingTime) {
  addCreateRecipe(event, "create:crushing", {
    ingredients: ingredients,
    results: results,
    processingTime: processingTime,
  });
}

/**
 * Add Washing Recipe for Create.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {Array} ingredients - The array of ingredients.
 * @param {Array} results - The array of results.
 */
function addWashingRecipe(event, ingredients, results) {
  addCreateRecipe(event, "create:splashing", {
    ingredients: ingredients,
    results: results,
  });
}

/**
 * Add Pressing Recipe for Create.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {Array} ingredients - The array of ingredients.
 * @param {Array} results - The array of results.
 */
function addPressingRecipe(event, ingredients, results) {
  addCreateRecipe(event, "create:pressing", {
    ingredients: ingredients,
    results: results,
  });
}

/**
 * Add Mixing Recipe for Create. It is possible to supply a `count` key for each ingredients.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {Array} ingredients - The array of ingredients.
 * @param {Array} results - The results of the recipe.
 * @param {'none'|'heated'|'superheated'} heatRequirement - The heat requirement of the recipe.
 */
function addMixingRecipe(event, ingredients, results, heatRequirement) {
  const processedIngredients = processIngredientsWithCount(ingredients);
  addCreateRecipe(event, "create:mixing", {
    ingredients: processedIngredients,
    results: results,
    heatRequirement: heatRequirement,
  });
}

/**
 * Return an array of results for crushing ore recipes containing the item with its count, experience nuggets and its stone.
 * @param {String} item - The item ID corresponding to the result of crushing the ore.
 * @param {Number} count - The number of `item` obtained by crushing. Note that there will always a chance to have one more of the item, on a 25% chance
 * @param {String} stone - The stone the crushing recipe should return when crushing the ore.
 * @returns {Array} - The array of results
 **/
function getOreCrushingResult(item, count, stone) {
  return [
    { item: item, count: count },
    { item: item, chance: 0.25 },
    { item: "create:experience_nugget", chance: 0.75 },
    { item: stone, chance: 0.125 },
  ];
}

function registerBetterArcheologyRecipes(event) {
  addWashingRecipe(
    event,
    [{ tag: "minecraft:logs" }],
    [{ item: "betterarcheology:rotten_log", count: 1, chance: 0.8 }],
  );
}

function registerOresEveryDimensionRecipes(event) {
  const ores = [
    {
      item: "mysticrift_endnether_ores:netherrack_iron_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:iron_end_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:copper_end_ore",
      resultItem: "create:crushed_raw_copper",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_copper_ore",
      resultItem: "create:crushed_raw_copper",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:gold_end_ore",
      resultItem: "create:crushed_raw_gold",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:coal_end_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_coal_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:redstone_end_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_redstone_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:emerald_end_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_emerald_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:diamond_end_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherite_end_ore",
      resultItem: "minecraft:netherite_scrap",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_diamond_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "mysticrift_endnether_ores:lapis_end_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:end_stone",
    },
    {
      item: "mysticrift_endnether_ores:netherrack_lapis_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:netherrack",
    },
  ];

  ores.forEach((ore) => {
    const { stone, item, resultItem, count } = ore;
    addCrushingRecipe(
      event,
      [{ item: item }],
      getOreCrushingResult(resultItem, count, stone),
      350,
    );
  });
}

function registerEndRecipes(event) {
  // ---------------- //
  // Pressing Recipes //
  // ---------------- //

  addPressingRecipe(
    event,
    [{ item: "betterend:thallasium_ingot" }],
    [{ item: "betterend:thallasium_forged_plate" }],
  );

  addPressingRecipe(
    event,
    [{ item: "betterend:terminite_ingot" }],
    [{ item: "betterend:terminite_forged_plate" }],
  );

  addPressingRecipe(
    event,
    [{ item: "betterend:aeternium_ingot" }],
    [{ item: "betterend:aeternium_forged_plate" }],
  );

  // ---------------- //
  // Mixing Recipes //
  // ---------------- //

  addMixingRecipe(
    event,
    [
      { item: "betterend:terminite_ingot" },
      { item: "minecraft:netherite_ingot" },
    ],
    [{ item: "betterend:aeternium_ingot", count: 1 }],
    "superheated",
  );

  addMixingRecipe(
    event,
    [{ tag: "c:iron_ingots" }, { item: "betterend:ender_dust" }],
    [{ item: "betterend:terminite_ingot", count: 1 }],
    "superheated",
  );

  // ---------------- //
  // Crushing Recipes //
  // ---------------- //

  addCrushingRecipe(
    event,
    [{ item: "betterend:thallasium_ore" }],
    getOreCrushingResult("betterend:thallasium_raw", 3, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    event,
    [{ item: "betterend:ender_ore" }],
    getOreCrushingResult("betterend:ender_shard", 4, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    event,
    [{ item: "betterend:amber_ore" }],
    getOreCrushingResult("betterend:raw_amber", 4, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    event,
    [{ item: "minecraft:ender_pearl" }],
    [
      { item: "betterend:ender_dust", count: 2 },
      { item: "betterend:ender_shard", chance: 0.125 },
    ],
    350,
  );

  addCrushingRecipe(
    event,
    [{ item: "betterend:ender_shard" }],
    [
      { item: "betterend:ender_dust", count: 1 },
      { item: "betterend:ender_dust", chance: 0.125 },
    ],
    350,
  );
}

function registerBetternetherRecipes(event) {
  addCrushingRecipe(
    event,
    [{ item: "betternether:cincinnasite_ore" }],
    getOreCrushingResult(
      "betternether:cincinnasite",
      3,
      "minecraft:netherrack",
    ),
    350,
  );

  addCrushingRecipe(
    event,
    [{ item: "betternether:nether_ruby_ore" }],
    getOreCrushingResult("betternether:nether_ruby", 4, "minecraft:netherrack"),
    350,
  );
}

ServerEvents.recipes((event) => {
  registerBetterArcheologyRecipes(event);
  registerOresEveryDimensionRecipes(event);
  registerEndRecipes(event);
  registerBetternetherRecipes(event);
});
