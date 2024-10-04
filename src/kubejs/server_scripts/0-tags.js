function addMissingDimensionOres(event, dimension, ores) {
  ores.forEach((item) => {
    event.add(`c:${dimension}_ores`, item);

    switch (dimension) {
      case "nether":
        event.add("c:ores_in_ground/netherrack", item);
        return;
      case "end":
      default:
        event.add("c:ores_in_ground/end_stone", item);
    }
  });
}

function addMissingOresType(event, type, ores) {
  ores.forEach((item) => {
    event.add(`minecraft:${type}_ores`, item);
    event.add(`c:${type}_ores`, item);
  });
}

function registerEggs(event) {
  const items = ["naturalist:tortoise_egg", "naturalist:alligator_egg"];

  items.forEach((item) => {
    event.add("c:eggs", item);
  });
}

function registerOriginsMeat(event) {
  const items = [
    // Farmer's Delight Items
    "farmersdelight:minced_beef",
    "farmersdelight:beef_patty",
    "farmersdelight:chicken_cuts",
    "farmersdelight:cooked_chicken_cuts",
    "farmersdelight:bacon",
    "farmersdelight:cooked_bacon",
    "farmersdelight:cod_slice",
    "farmersdelight:cooked_cod_slice",
    "farmersdelight:salmon_slice",
    "farmersdelight:cooked_salmon_slice",
    "farmersdelight:mutton_chops",
    "farmersdelight:cooked_mutton_chops",
    "farmersdelight:ham",
    "farmersdelight:fried_egg",
    "farmersdelight:smoked_ham",
    "farmersdelight:barbecue_stick",
    "farmersdelight:egg_sandwich",
    "farmersdelight:bacon_sandwich",
    "farmersdelight:chicken_sandwich",
    "farmersdelight:hamburger",
    "farmersdelight:mutton_wrap",
    "farmersdelight:dog_food",

    // Create: Food

    // End's Delight Items
    "ends_delight:shulker_meat",
    "ends_delight:shulker_meat_slice",
    "ends_delight:roasted_shulker_meat",
    "ends_delight:roasted_shulker_meat_slice",
    "ends_delight:dragon_leg",
    "ends_delight:roasted_dragon_leg",
    "ends_delight:dragon_meat",
    "ends_delight:roasted_dragon_meat",
    "ends_delight:dragon_meat_cuts",
    "ends_delight:roasted_dragon_meat_cuts",
    "ends_delight:raw_endermite_meat",
    "ends_delight:dried_endermite_meat",

    // Naturalist Items
    "naturalist:bass",
    "naturalist:cooked_bass",
    "naturalist:duck",
    "naturalist:cooked_duck",
    "naturalist:venison",
    "naturalist:cooked_venison",
    "naturalist:catfish",
    "naturalist:cooked_catfish",
    "naturalist:lizard_tail",
    "naturalist:cooked_lizard_tail",
  ];

  items.forEach((item) => {
    event.add("origins:meat", item);
  });
}

function registerOriginsStrongArmsBlocks(event) {
  const items = [
    "minecraft:end_stone",
    "betterend:sandy_jadestone",
    "betterend:azure_jadestone",
    "betterend:virid_jadestone",
    "betterend:flavolite",
    "betterend:umbralith",
    "betterend:violecite",
    "betterend:brimstone",
    "betterend:sulphuric_rock",
    "betterend:pallidium_tiny",
    "betterend:pallidium_thin",
    "betterend:pallidium_heavy",
    "betterend:pallidium_full",
    "betterend:end_mycelium",
    "betterend:end_moss",
    "betterend:chorus_nylium",
    "betterend:cave_moss",
    "betterend:crystal_moss",
    "betterend:pink_moss",
    "betterend:shadow_grass",
    "betterend:amber_moss",
    "betterend:jungle_moss",
    "betterend:sangnum",
    "betterend:rutiscus",
    "betternether:soul_sandstone",
    "betternether:soul_sandstone_smooth",
    "betternether:nether_moss",
    "betternether:jungle_grass",
    "betternether:mushroom_grass",
    "betternether:sepia_mushroom_grass",
    "betternether:ceiling_mushrooms",
    "betternether:nether_mycelium",
  ];

  items.forEach((item) => {
    event.add("origins:natural_stone", item);
  });
}

function registerOresTags(event) {
  const netherOres = [
    "netherandend:nether_iron_ore",
    "netherandend:nether_coal_ore",
    "netherandend:nether_copper_ore",
    "netherandend:nether_diamond_ore",
    "netherandend:nether_redstone_ore",
    "netherandend:nether_emerald_ore",
    "netherandend:nether_lapis_ore",
  ];

  const endOres = [
    "netherandend:end_iron_ore",
    "netherandend:end_coal_ore",
    "netherandend:end_copper_ore",
    "netherandend:end_diamond_ore",
    "netherandend:end_redstone_ore",
    "netherandend:end_emerald_ore",
    "netherandend:end_lapis_ore",
    "netherandend:end_gold_ore",
    "netherandend:ender_pearl_cluster",
  ];

  addMissingDimensionOres(event, "nether", netherOres);
  addMissingDimensionOres(event, "end", endOres);

  addMissingOresType(event, "iron", [
    "netherandend:nether_iron_ore",
    "netherandend:end_iron_ore",
  ]);
  addMissingOresType(event, "gold", ["netherandend:end_gold_ore"]);
  addMissingOresType(event, "copper", [
    "netherandend:nether_copper_ore",
    "netherandend:end_copper_ore",
  ]);
  addMissingOresType(event, "coal", [
    "netherandend:nether_coal_ore",
    "netherandend:end_coal_ore",
  ]);
  addMissingOresType(event, "diamond", [
    "netherandend:nether_diamond_ore",
    "netherandend:end_diamond_ore",
  ]);
  addMissingOresType(event, "emerald", [
    "netherandend:nether_emerald_ore",
    "netherandend:end_emerald_ore",
  ]);
  addMissingOresType(event, "lapis", [
    "netherandend:nether_lapis_ore",
    "netherandend:end_lapis_ore",
  ]);
  addMissingOresType(event, "redstone", [
    "netherandend:nether_redstone_ore",
    "netherandend:end_redstone_ore",
  ]);
}

ServerEvents.tags("item", (event) => {
  registerOresTags(event);
  registerOriginsMeat(event);
  registerEggs(event);
  event.add("origins:shield", "endermanoverhaul:corrupted_shield");
  // event.add("minecraft:stone_crafting_material", "minecraft:netherrack");
});

ServerEvents.tags("block", (event) => {
  registerOriginsStrongArmsBlocks(event);
});
