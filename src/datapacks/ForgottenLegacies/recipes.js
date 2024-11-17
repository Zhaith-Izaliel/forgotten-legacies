const fs = require("node:fs");
const path = require("node:path");

/**
 * Add a recipe for Create.
 * See https://github.com/Creators-of-Create/Create/wiki/Custom-Recipes
 * @param {*} event - The server event to create recipes.
 * @param {String} type - The type of recipe.
 * @param {*} options - The options of the recipe, usually containing the ingredients and results.
 */
function addCreateRecipe(name, event, type, options) {
  const object = options;
  object.type = type;

  event.custom(name, object);
}

function processIngredientsWithCount(ingredients) {
  const processedIngredients = [];

  ingredients.forEach((item) => {
    if (item.count) {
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
function addCrushingRecipe(name, event, ingredients, results, processingTime) {
  addCreateRecipe(name, event, "create:crushing", {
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
function addWashingRecipe(name, event, ingredients, results) {
  addCreateRecipe(name, event, "create:splashing", {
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
function addPressingRecipe(name, event, ingredients, results) {
  addCreateRecipe(name, event, "create:pressing", {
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
function addMixingRecipe(name, event, ingredients, results, heatRequirement) {
  const processedIngredients = processIngredientsWithCount(ingredients);
  addCreateRecipe(name, event, "create:mixing", {
    name,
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
function getOreCrushingResult(item, count, stone, bonus) {
  const result = [
    { item: item, count: count },
    { item: item, chance: 0.25 },
    { item: "create:experience_nugget", chance: 0.75 },
    { item: stone, chance: 0.125 },
  ];

  if (bonus) {
    result.push(bonus);
  }

  return result;
}

function addBarkRecipe(name, event, modId, wood) {
  const barkItem =
    modId === "betternether" || wood === "hellbark"
      ? `immersive_weathering:${modId}/${wood}_scales`
      : `immersive_weathering:${modId}/${wood}_bark`;

  const woodItem =
    modId === "betterend" || modId === "betternether"
      ? `${modId}:${wood}_stripped_bark`
      : `${modId}:stripped_${wood}_wood`;

  const strippedLogItem =
    modId === "betterend" || modId === "betternether"
      ? `${modId}:${wood}_stripped_log`
      : `${modId}:stripped_${wood}_log`;

  const logItem = `${modId}:${wood}_log`;

  const woodBarkItem =
    modId === "betterend" || modId === "betternether"
      ? `${modId}:${wood}_bark`
      : `${modId}:${wood}_wood`;

  event.shapeless(`${name}_to_log`, `${logItem}`, [strippedLogItem, barkItem]);
  event.shapeless(`${name}_to_log`, `${woodBarkItem}`, [woodItem, barkItem]);
  event.shapeless(`${name}_to_wood`, `${woodBarkItem}`, [logItem, barkItem]);
}

function registerBarkRecipe(event) {
  const items = [
    {
      modId: "betterend",
      item: "mossy_glowshroom",
      name: "mossy_glowshroom_bark",
    },
    {
      modId: "betterend",
      item: "mossy_glowshroom",
      name: "mossy_glowshroom_bark",
    },
    {
      modId: "betterend",
      item: "pythadendron",
      name: "pythadendron_bark",
    },
    {
      modId: "betterend",
      item: "end_lotus",
      name: "end_lotus_bark",
    },
    {
      modId: "betterend",
      item: "lacugrove",
      name: "lacugrove_bark",
    },
    {
      modId: "betterend",
      item: "dragon_tree",
      name: "dragon_tree_bark",
    },
    {
      modId: "betterend",
      item: "helix_tree",
      name: "helix_tree_bark",
    },
    {
      modId: "betterend",
      item: "tenanea",
      name: "tenanea_bark",
    },
    {
      modId: "betterend",
      item: "umbrella_tree",
      name: "umbrella_tree_bark",
    },
    {
      modId: "betterend",
      item: "jellyshroom",
      name: "jellyshroom_bark",
    },
    {
      modId: "betterend",
      item: "lucernia",
      name: "lucernia_bark",
    },

    {
      modId: "betternether",
      item: "stalagnate",
      name: "stalagnate_bark",
    },
    {
      modId: "betternether",
      item: "willow",
      name: "willow_bark",
    },
    {
      modId: "betternether",
      item: "wart",
      name: "wart_bark",
    },
    {
      modId: "betternether",
      item: "rubeus",
      name: "rubeus_bark",
    },
    {
      modId: "betternether",
      item: "mushroom_fir",
      name: "mushroom_fir_bark",
    },
    {
      modId: "betternether",
      item: "anchor_tree",
      name: "anchor_tree_bark",
    },
    {
      modId: "betternether",
      item: "nether_sakura",
      name: "nether_sakura_bark",
    },

    {
      modId: "biomesoplenty",
      item: "fir",
      name: "fir_bark",
    },
    {
      modId: "biomesoplenty",
      item: "pine",
      name: "pine_bark",
    },
    {
      modId: "biomesoplenty",
      item: "maple",
      name: "maple_bark",
    },
    {
      modId: "biomesoplenty",
      item: "redwood",
      name: "redwood_bark",
    },
    {
      modId: "biomesoplenty",
      item: "mahogany",
      name: "mahogany_bark",
    },
    {
      modId: "biomesoplenty",
      item: "jacaranda",
      name: "jacaranda_bark",
    },
    {
      modId: "biomesoplenty",
      item: "palm",
      name: "palm_bark",
    },
    {
      modId: "biomesoplenty",
      item: "willow",
      name: "willow_bark",
    },
    {
      modId: "biomesoplenty",
      item: "dead",
      name: "dead_bark",
    },
    {
      modId: "biomesoplenty",
      item: "magic",
      name: "magic_bark",
    },
    {
      modId: "biomesoplenty",
      item: "umbran",
      name: "umbran_bark",
    },
    {
      modId: "biomesoplenty",
      item: "hellbark",
      name: "hellbark_bark",
    },
    {
      modId: "biomesoplenty",
      item: "empyreal",
      name: "empyreal_bark",
    },
  ];

  items.forEach((item) => {
    addBarkRecipe(item.name, event, item.modId, item.item);
  });
}

function registerBetterArcheologyRecipes(event) {
  addWashingRecipe(
    "washing_rotten_log",
    event,
    [{ tag: "minecraft:logs" }],
    [{ item: "betterarcheology:rotten_log", count: 1, chance: 0.8 }],
  );
}

function registerOresCrushing(event) {
  const ores = [
    {
      item: "beo:end_zinc_ore",
      name: "crushing_end_zinc_ore",
      resultItem: "create:crushed_raw_zinc",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_zinc_ore",
      name: "crushing_nether_zinc_ore",
      resultItem: "create:crushed_raw_zinc",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_tin_ore",
      name: "crushing_end_tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_tin_ore",
      name: "crushing_nether_tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_osmium_ore",
      name: "crushing_end_osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 2,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_osmium_ore",
      name: "crushing_nether_osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 2,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_silver_ore",
      name: "crushing_end_silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_silver_ore",
      name: "crushing_nether_silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "bno:nether_iron_ore",
      name: "crushing_nether_iron_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_iron_ore",
      name: "crushing_end_iron_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "beo:end_copper_ore",
      name: "crushing_end_copper_ore",
      resultItem: "create:crushed_raw_copper",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_copper_ore",
      name: "crushing_nether_copper_ore",
      resultItem: "create:crushed_raw_copper",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_gold_ore",
      name: "crushing_end_gold_ore",
      resultItem: "create:crushed_raw_gold",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "beo:end_coal_ore",
      name: "crushing_end_coal_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_coal_ore",
      name: "crushing_nether_coal_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_redstone_ore",
      name: "crushing_end_redstone_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_redstone_ore",
      name: "crushing_nether_redstone_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_emerald_ore",
      name: "crushing_end_emerald_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_emerald_ore",
      name: "crushing_nether_emerald_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_diamond_ore",
      name: "crushing_end_diamond_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_diamond_ore",
      name: "crushing_nether_diamond_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_lapis_ore",
      name: "crushing_end_lapis_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_lapis_ore",
      name: "crushing_nether_lapis_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:netherrack",
    },

    {
      item: "mythicmetals:adamantite_ore",
      name: "crushing_adamantite_ore",
      resultItem: "mythicmetals:raw_adamantite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_adamantite_ore",
      name: "crushing_deepslate_adamantite_ore",
      resultItem: "mythicmetals:raw_adamantite",
      count: 2,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:aquarium_ore",
      name: "crushing_aquarium_ore",
      resultItem: "mythicmetals:raw_aquarium",
      count: 2,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:aquarium_pearl",
        name: "crushing_aquarium_pearl",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:banglum_ore",
      name: "crushing_banglum_ore",
      resultItem: "mythicmetals:raw_banglum",
      count: 2,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:banglum_chunk",
        name: "crushing_banglum_chunk",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:nether_banglum_ore",
      name: "crushing_nether_banglum_ore",
      resultItem: "mythicmetals:raw_banglum",
      count: 2,
      stone: "minecraft:netherrack",
      bonus: {
        item: "mythicmetals:banglum_chunk",
        name: "crushing_banglum_chunk",
        chance: 0.07,
      },
    },
    {
      item: "mythicmetals:carmot_ore",
      name: "crushing_carmot_ore",
      resultItem: "mythicmetals:raw_carmot",
      count: 1,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:carmot_stone",
        name: "crushing_carmot_stone",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:deepslate_carmot_ore",
      name: "crushing_deepslate_carmot_ore",
      resultItem: "mythicmetals:raw_carmot",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
      bonus: {
        item: "mythicmetals:carmot_stone",
        name: "crushing_carmot_stone",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:stormyx_ore",
      name: "crushing_stormyx_ore",
      resultItem: "mythicmetals:raw_stormyx",
      count: 1,
      stone: "minecraft:netherrack",
      bonus: {
        item: "mythicmetals:stormyx_shell",
        name: "crushing_stormyx_shell",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:blackstone_stormyx_ore",
      name: "crushing_blackstone_stormyx_ore",
      resultItem: "mythicmetals:raw_stormyx",
      count: 1,
      stone: "minecraft:blackstone",
      bonus: {
        item: "mythicmetals:stormyx_shell",
        name: "crushing_stormyx_shell",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:tin_ore",
      name: "crushing_tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:osmium_ore",
      name: "crushing_osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:silver_ore",
      name: "crushing_silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:manganese_ore",
      name: "crushing_manganese_ore",
      resultItem: "mythicmetals:raw_manganese",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:quadrillum_ore",
      name: "crushing_quadrillum_ore",
      resultItem: "mythicmetals:raw_quadrillum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:midas_gold_ore",
      name: "crushing_midas_gold_ore",
      resultItem: "mythicmetals:raw_midas_gold",
      count: 2,
      stone: "minecraft:netherrack",
    },
    {
      item: "mythicmetals:palladium_ore",
      name: "crushing_palladium_ore",
      resultItem: "mythicmetals:raw_palladium",
      count: 1,
      stone: "minecraft:netherrack",
    },
    {
      item: "mythicmetals:kyber_ore",
      name: "crushing_kyber_ore",
      resultItem: "mythicmetals:raw_kyber",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:calcite_kyber_ore",
      name: "crushing_calcite_kyber_ore",
      resultItem: "mythicmetals:raw_kyber",
      count: 1,
      stone: "minecraft:calcite",
    },
    {
      item: "mythicmetals:starrite_ore",
      name: "crushing_starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:calcite_starrite_ore",
      name: "crushing_calcite_starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:calcite",
    },
    {
      item: "mythicmetals:end_stone_starrite_ore",
      name: "crushing_end_stone_starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:end_stone",
    },
    {
      item: "mythicmetals:mythril_ore",
      name: "crushing_mythril_ore",
      resultItem: "mythicmetals:raw_mythril",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_mythril_ore",
      name: "crushing_deepslate_mythril_ore",
      resultItem: "mythicmetals:raw_mythril",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:orichalcum_ore",
      name: "crushing_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_orichalcum_ore",
      name: "crushing_deepslate_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:tuff_orichalcum_ore",
      name: "crushing_tuff_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:tuff",
    },
    {
      item: "mythicmetals:smooth_basalt_orichalcum_ore",
      name: "crushing_smooth_basalt_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:basalt",
    },
    {
      item: "mythicmetals:morkite_ore",
      name: "crushing_morkite_ore",
      resultItem: "mythicmetals:morkite",
      count: 2,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_morkite_ore",
      name: "crushing_deepslate_morkite_ore",
      resultItem: "mythicmetals:morkite",
      count: 2,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:prometheum_ore",
      name: "crushing_prometheum_ore",
      resultItem: "mythicmetals:raw_prometheum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_prometheum_ore",
      name: "crushing_deepslate_prometheum_ore",
      resultItem: "mythicmetals:raw_prometheum",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:runite_ore",
      name: "crushing_runite_ore",
      resultItem: "mythicmetals:raw_runite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_runite_ore",
      name: "crushing_deepslate_runite_ore",
      resultItem: "mythicmetals:raw_runite",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:unobtainium_ore",
      name: "crushing_unobtainium_ore",
      resultItem: "mythicmetals:unobtainium",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_unobtainium_ore",
      name: "crushing_deepslate_unobtainium_ore",
      resultItem: "mythicmetals:unobtainium",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
  ];

  ores.forEach((ore) => {
    const { stone, item, resultItem, count, bonus, name } = ore;
    addCrushingRecipe(
      name,
      event,
      [{ item: item }],
      getOreCrushingResult(resultItem, count, stone, bonus),
      350,
    );
  });
}

function registerBetterendRecipes(event) {
  // ---------------- //
  // Pressing Recipes //
  // ---------------- //

  addPressingRecipe(
    "pressing_thallasium",
    event,
    [{ item: "betterend:thallasium_ingot" }],
    [{ item: "betterend:thallasium_forged_plate" }],
  );

  addPressingRecipe(
    "pressing_terminite",
    event,
    [{ item: "betterend:terminite_ingot" }],
    [{ item: "betterend:terminite_forged_plate" }],
  );

  addPressingRecipe(
    "pressing_aeternium",
    event,
    [{ item: "betterend:aeternium_ingot" }],
    [{ item: "betterend:aeternium_forged_plate" }],
  );

  // ---------------- //
  // Mixing Recipes //
  // ---------------- //

  addMixingRecipe(
    "mixing_aeternium",
    event,
    [
      { item: "betterend:terminite_ingot" },
      { item: "minecraft:netherite_ingot" },
    ],
    [{ item: "betterend:aeternium_ingot", count: 1 }],
    "superheated",
  );

  addMixingRecipe(
    "mixing_terminite",
    event,
    [{ tag: "c:iron_ingots" }, { item: "betterend:ender_dust" }],
    [{ item: "betterend:terminite_ingot", count: 1 }],
    "superheated",
  );

  // ---------------- //
  // Crushing Recipes //
  // ---------------- //

  addCrushingRecipe(
    "crushing_thallasium_ore",
    event,
    [{ item: "betterend:thallasium_ore" }],
    getOreCrushingResult("betterend:thallasium_raw", 3, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    "crushing_ender_ore",
    event,
    [{ item: "betterend:ender_ore" }],
    getOreCrushingResult("betterend:ender_shard", 4, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    "crushing_amber_ore",
    event,
    [{ item: "betterend:amber_ore" }],
    getOreCrushingResult("betterend:raw_amber", 4, "minecraft:end_stone"),
    350,
  );

  addCrushingRecipe(
    "crushing_ender_pearl",
    event,
    [{ item: "minecraft:ender_pearl" }],
    [
      { item: "betterend:ender_dust", count: 2 },
      { item: "betterend:ender_shard", chance: 0.125 },
    ],
    350,
  );

  addCrushingRecipe(
    "crushing_ender_shard",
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
    "crushing_cincinnasite_ore",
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
    "crushing_nether_ruby",
    event,
    [{ item: "betternether:nether_ruby_ore" }],
    getOreCrushingResult("betternether:nether_ruby", 4, "minecraft:netherrack"),
    350,
  );
}

function registerFarmersDelightRecipes(event) {
  event.smelting("smelting_fried_eggs", "farmersdelight:fried_egg", "c:eggs");
  event.smoking("smoking_fried_eggs", "farmersdelight:fried_egg", "c:eggs");
  event.campfireCooking(
    "campfire_fried_eggs",
    "farmersdelight:fried_egg",
    "c:eggs",
  );
}

function registerAdditionnalRecipes(event) {
  event.shaped(
    "end_origin_end_crystal",
    "minecraft:end_crystal",
    // prettier-ignore
    [
      "AAA", 
      "ABA", 
      "ACA"
    ],
    {
      A: { item: "minecraft:glass" },
      B: { item: "minecraft:ender_eye" },
      C: { item: "minecraft:shulker_shell" },
    },
  );

  event.shaped(
    "orb_of_origins",
    "origins:orb_of_origin",
    // prettier-ignore
    [
      "EDE",
      "APA",
      "EDE",
    ],
    {
      E: { item: "minecraft:echo_shard" },
      D: { item: "minecraft:diamond" },
      A: { item: "minecraft:amethyst_shard" },
      P: { item: "minecraft:ender_pearl" },
    },
  );

  event.custom("overworld_echo_shard", {
    type: "minecraft:smithing_transform",
    base: {
      item: "minecraft:amethyst_shard",
    },
    addition: {
      item: "minecraft:sculk",
    },
    template: {
      item: "minecraft:diamond",
    },
    result: {
      item: "minecraft:echo_shard",
    },
  });

  event.custom("end_origins_echo_shard", {
    type: "minecraft:smithing_transform",
    base: {
      item: "betterend:thallasium_forged_plate",
    },
    addition: {
      item: "betterend:ender_shard",
    },
    template: {
      item: "minecraft:diamond",
    },
    result: {
      item: "minecraft:echo_shard",
    },
  });

  event.custom("nether_origins_echo_shards", {
    type: "minecraft:smithing_transform",
    base: {
      item: "betternether:cincinnasite_ingot",
    },
    addition: {
      item: "betternether:nether_ruby",
    },
    template: {
      item: "minecraft:diamond",
    },
    result: {
      item: "minecraft:echo_shard",
    },
  });

  event.shaped(
    "end_origins_obsidian",
    "minecraft:obsidian",
    // prettier-ignore
    [
      "IIL", 
      "ICL", 
      "ILL"
    ],
    {
      I: { item: "betterend:dense_emerald_ice" },
      L: { item: "minecraft:echo_shard" },
      C: { item: "minecraft:ender_eye" },
    },
  );
}
const myEvent = {
  custom(name, object) {
    const fileName = `./data/forgotten-legacies/recipes/${name}.json`;
    fs.writeFile(fileName, JSON.stringify(object), (err) => {
      if (err) throw err;
      console.log(`The file ${fileName} has been saved`);
    });
  },
  shaped(name, result, grid, elements) {
    const object = {
      type: "minecraft:crafting_shaped",
      pattern: grid,
      key: elements,
      result: {
        item: result,
      },
    };
    this.custom(name, object);
  },
  shapeless(name, result, items) {
    const parsedItems = items.map((item) => ({ item }));
    const object = {
      type: "minecraft:crafting_shapeless",
      ingredients: parsedItems,
      result: {
        item: result,
      },
    };
    this.custom(name, object);
  },
  smelting(name, result, item) {
    const object = {
      type: "minecraft:smelting",
      ingredient: {
        tag: item,
      },
      result,
    };
    this.custom(name, object);
  },
  smoking(name, result, item) {
    const object = {
      type: "minecraft:smoking",
      ingredient: {
        tag: item,
      },
      result,
    };
    this.custom(name, object);
  },
  campfireCooking(name, result, item) {
    const object = {
      type: "minecraft:campfire_cooking",
      ingredient: {
        tag: item,
      },
      result,
    };
    this.custom(name, object);
  },
};

registerBetterArcheologyRecipes(myEvent);
registerOresCrushing(myEvent);
registerBetterendRecipes(myEvent);
registerBetternetherRecipes(myEvent);
registerAdditionnalRecipes(myEvent);
registerFarmersDelightRecipes(myEvent);
registerBarkRecipe(myEvent);
