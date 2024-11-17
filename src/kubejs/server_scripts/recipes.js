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

function addBarkRecipe(event, modId, wood) {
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

  event.shapeless(`1x ${logItem}`, [strippedLogItem, barkItem]);
  event.shapeless(`1x ${woodBarkItem}`, [woodItem, barkItem]);
  event.shapeless(`1x ${woodBarkItem}`, [logItem, barkItem]);
}

function registerBarkRecipe(event) {
  const items = [
    {
      modId: "betterend",
      item: "mossy_glowshroom",
    },
    {
      modId: "betterend",
      item: "mossy_glowshroom",
    },
    {
      modId: "betterend",
      item: "pythadendron",
    },
    {
      modId: "betterend",
      item: "end_lotus",
    },
    {
      modId: "betterend",
      item: "lacugrove",
    },
    {
      modId: "betterend",
      item: "dragon_tree",
    },
    {
      modId: "betterend",
      item: "helix_tree",
    },
    {
      modId: "betterend",
      item: "tenanea",
    },
    {
      modId: "betterend",
      item: "umbrella_tree",
    },
    {
      modId: "betterend",
      item: "jellyshroom",
    },
    {
      modId: "betterend",
      item: "lucernia",
    },

    {
      modId: "betternether",
      item: "stalagnate",
    },
    {
      modId: "betternether",
      item: "willow",
    },
    {
      modId: "betternether",
      item: "wart",
    },
    {
      modId: "betternether",
      item: "rubeus",
    },
    {
      modId: "betternether",
      item: "mushroom_fir",
    },
    {
      modId: "betternether",
      item: "anchor_tree",
    },
    {
      modId: "betternether",
      item: "nether_sakura",
    },

    {
      modId: "biomesoplenty",
      item: "fir",
    },
    {
      modId: "biomesoplenty",
      item: "pine",
    },
    {
      modId: "biomesoplenty",
      item: "maple",
    },
    {
      modId: "biomesoplenty",
      item: "redwood",
    },
    {
      modId: "biomesoplenty",
      item: "mahogany",
    },
    {
      modId: "biomesoplenty",
      item: "jacaranda",
    },
    {
      modId: "biomesoplenty",
      item: "palm",
    },
    {
      modId: "biomesoplenty",
      item: "willow",
    },
    {
      modId: "biomesoplenty",
      item: "dead",
    },
    {
      modId: "biomesoplenty",
      item: "magic",
    },
    {
      modId: "biomesoplenty",
      item: "umbran",
    },
    {
      modId: "biomesoplenty",
      item: "hellbark",
    },
    {
      modId: "biomesoplenty",
      item: "empyreal",
    },
  ];

  items.forEach((item) => {
    addBarkRecipe(event, item.modId, item.item);
  });
}

function registerBetterArcheologyRecipes(event) {
  addWashingRecipe(
    event,
    [{ tag: "minecraft:logs" }],
    [{ item: "betterarcheology:rotten_log", count: 1, chance: 0.8 }],
  );
}

function registerOresCrushing(event) {
  const ores = [
    {
      item: "beo:end_zinc_ore",
      resultItem: "create:crushed_raw_zinc",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_zinc_ore",
      resultItem: "create:crushed_raw_zinc",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 2,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 2,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "bno:nether_iron_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_iron_ore",
      resultItem: "create:crushed_raw_iron",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "beo:end_copper_ore",
      resultItem: "create:crushed_raw_copper",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_copper_ore",
      resultItem: "create:crushed_raw_copper",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_gold_ore",
      resultItem: "create:crushed_raw_gold",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "beo:end_coal_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_coal_ore",
      resultItem: "minecraft:coal",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_redstone_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_redstone_ore",
      resultItem: "minecraft:redstone",
      count: 8,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_emerald_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_emerald_ore",
      resultItem: "minecraft:emerald",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_diamond_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_diamond_ore",
      resultItem: "minecraft:diamond",
      count: 3,
      stone: "minecraft:netherrack",
    },
    {
      item: "beo:end_lapis_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:end_stone",
    },
    {
      item: "bno:nether_lapis_ore",
      resultItem: "minecraft:lapis_lazuli",
      count: 14,
      stone: "minecraft:netherrack",
    },

    {
      item: "mythicmetals:adamantite_ore",
      resultItem: "mythicmetals:raw_adamantite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_adamantite_ore",
      resultItem: "mythicmetals:raw_adamantite",
      count: 2,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:aquarium_ore",
      resultItem: "mythicmetals:raw_aquarium",
      count: 2,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:aquarium_pearl",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:banglum_ore",
      resultItem: "mythicmetals:raw_banglum",
      count: 2,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:banglum_chunk",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:nether_banglum_ore",
      resultItem: "mythicmetals:raw_banglum",
      count: 2,
      stone: "minecraft:netherrack",
      bonus: {
        item: "mythicmetals:banglum_chunk",
        chance: 0.07,
      },
    },
    {
      item: "mythicmetals:carmot_ore",
      resultItem: "mythicmetals:raw_carmot",
      count: 1,
      stone: "minecraft:cobblestone",
      bonus: {
        item: "mythicmetals:carmot_stone",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:deepslate_carmot_ore",
      resultItem: "mythicmetals:raw_carmot",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
      bonus: {
        item: "mythicmetals:carmot_stone",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:stormyx_ore",
      resultItem: "mythicmetals:raw_stormyx",
      count: 1,
      stone: "minecraft:netherrack",
      bonus: {
        item: "mythicmetals:stormyx_shell",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:blackstone_stormyx_ore",
      resultItem: "mythicmetals:raw_stormyx",
      count: 1,
      stone: "minecraft:blackstone",
      bonus: {
        item: "mythicmetals:stormyx_shell",
        chance: 0.05,
      },
    },
    {
      item: "mythicmetals:tin_ore",
      resultItem: "create:crushed_raw_tin",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:osmium_ore",
      resultItem: "create:crushed_raw_osmium",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:silver_ore",
      resultItem: "create:crushed_raw_silver",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:manganese_ore",
      resultItem: "mythicmetals:raw_manganese",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:quadrillum_ore",
      resultItem: "mythicmetals:raw_quadrillum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:midas_gold_ore",
      resultItem: "mythicmetals:raw_midas_gold",
      count: 2,
      stone: "minecraft:netherrack",
    },
    {
      item: "mythicmetals:palladium_ore",
      resultItem: "mythicmetals:raw_palladium",
      count: 1,
      stone: "minecraft:netherrack",
    },
    {
      item: "mythicmetals:kyber_ore",
      resultItem: "mythicmetals:raw_kyber",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:calcite_kyber_ore",
      resultItem: "mythicmetals:raw_kyber",
      count: 1,
      stone: "minecraft:calcite",
    },
    {
      item: "mythicmetals:starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:calcite_starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:calcite",
    },
    {
      item: "mythicmetals:end_stone_starrite_ore",
      resultItem: "mythicmetals:starrite",
      count: 1,
      stone: "minecraft:end_stone",
    },
    {
      item: "mythicmetals:mythril_ore",
      resultItem: "mythicmetals:raw_mythril",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_mythril_ore",
      resultItem: "mythicmetals:raw_mythril",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:tuff_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:tuff",
    },
    {
      item: "mythicmetals:smooth_basalt_orichalcum_ore",
      resultItem: "mythicmetals:raw_orichalcum",
      count: 1,
      stone: "minecraft:basalt",
    },
    {
      item: "mythicmetals:morkite_ore",
      resultItem: "mythicmetals:morkite",
      count: 2,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_morkite_ore",
      resultItem: "mythicmetals:morkite",
      count: 2,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:prometheum_ore",
      resultItem: "mythicmetals:raw_prometheum",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_prometheum_ore",
      resultItem: "mythicmetals:raw_prometheum",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:runite_ore",
      resultItem: "mythicmetals:raw_runite",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_runite_ore",
      resultItem: "mythicmetals:raw_runite",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
    {
      item: "mythicmetals:unobtainium_ore",
      resultItem: "mythicmetals:unobtainium",
      count: 1,
      stone: "minecraft:cobblestone",
    },
    {
      item: "mythicmetals:deepslate_unobtainium_ore",
      resultItem: "mythicmetals:unobtainium",
      count: 1,
      stone: "minecraft:cobbled_deepslate",
    },
  ];

  ores.forEach((ore) => {
    const { stone, item, resultItem, count, bonus } = ore;
    addCrushingRecipe(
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

function registerFarmersDelightRecipes(event) {
  event.smelting("farmersdelight:fried_egg", "#c:eggs");
  event.smoking("farmersdelight:fried_egg", "#c:eggs");
  event.campfireCooking("farmersdelight:fried_egg", "#c:eggs");
}

function registerAdditionnalRecipes(event) {
  event.shaped(
    "minecraft:end_crystal",
    // prettier-ignore
    [
      "AAA", 
      "ABA", 
      "ACA"
    ],
    {
      A: "minecraft:glass",
      B: "minecraft:ender_eye",
      C: "minecraft:shulker_shell",
    },
  );

  event.shapeless("9x minecraft:string", ["minecraft:cobweb"]);

  event.shaped(
    "origins:orb_of_origin",
    // prettier-ignore
    [
      "EDE",
      "APA",
      "EDE",
    ],
    {
      E: "minecraft:echo_shard",
      D: "minecraft:diamond",
      A: "minecraft:amethyst_shard",
      P: "minecraft:ender_pearl",
    },
  );

  event.custom({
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

  event.custom({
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

  event.custom({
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
    "minecraft:obsidian",
    // prettier-ignore
    [
      "IIL", 
      "ICL", 
      "ILL"
    ],
    {
      I: "betterend:dense_emerald_ice",
      L: "minecraft:echo_shard",
      C: "minecraft:ender_eye",
    },
  );
}

// ServerEvents.recipes((event) => {
// registerBetterArcheologyRecipes(event);
// registerOresCrushing(event);
// registerBetterendRecipes(event);
// registerBetternetherRecipes(event);
// registerAdditionnalRecipes(event);
// registerFarmersDelightRecipes(event);
// registerBarkRecipe(event);

//   event.remove({
//     input: "#c:ores_in_ground/end_stone",
//     type: "create:crushing",
//   });

//   event.remove({
//     input: "#c:ores_in_ground/netherrack",
//     type: "create:crushing",
//   });
// });
