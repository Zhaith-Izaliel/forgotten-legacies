function addSaltTags(event, item) {
  event.add("c:salt", item);
  event.add("c:salt_compat", item);
}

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

function addImmersiveWeatheringFlammable(event, item, type) {
  event.add(`immersive_weathering:flammable_${type}`, item);
}

// function addMissingOresType(event, type, ores) {
//   ores.forEach((item) => {
//     event.add(`minecraft:${type}_ores`, item);
//     event.add(`c:${type}_ores`, item);
//   });
// }

function registerCompostTag(event) {
  event.add(
    "nethersdelight:soul_compost_activators",
    "immersive_weathering:nulch_block",
  );
  event.add(
    "farmersdelight:compost_activators",
    "immersive_weathering:mulch_block",
  );
}

function registerEggs(event) {
  const items = ["naturalist:tortoise_egg", "naturalist:alligator_egg"];

  items.forEach((item) => {
    event.add("c:eggs", item);
  });
}

function registerNonFlammableWoods(event) {
  const items = [
    "betternether:warped_door",
    "betternether:warped_chest",
    "betternether:warped_barrel",
    "betternether:crimson_door",
    "betternether:crimson_chest",
    "betternether:crimson_barrel",

    "betternether:nether_reed_planks",
    "betternether:nether_reed_fence",
    "betternether:netherfence_gate",
    "betternether:nether_reed_stairs",
    "betternether:nether_reed_slab",
    "betternether:nether_reed_button",
    "betternether:nether_reed_plate",
    "betternether:nether_reed_trapdoor",
    "betternether:nether_reed_door",
    "betternether:nether_reed_chest",
    "betternether:nether_reed_barrel",
    "betternether:nether_reed_roof_stairs",
    "betternether:nether_reed_roof_slab",

    "betternether:stalagnate_planks",
    "betternether:stalagnate_fence",
    "betternether:stalagence_gate",
    "betternether:stalagnate_stairs",
    "betternether:stalagnate_slab",
    "betternether:stalagnate_button",
    "betternether:stalagnate_plate",
    "betternether:stalagnate_trapdoor",
    "betternether:stalagnate_door",
    "betternether:stalagnate_chest",
    "betternether:stalagnate_barrel",
    "betternether:stalagnate_roof_stairs",
    "betternether:stalagnate_roof_slab",

    "betternether:willow_planks",
    "betternether:willow_fence",
    "betternether:willow_gate",
    "betternether:willow_stairs",
    "betternether:willow_slab",
    "betternether:willow_button",
    "betternether:willow_plate",
    "betternether:willow_trapdoor",
    "betternether:willow_door",
    "betternether:willow_chest",
    "betternether:willow_barrel",
    "betternether:willow_roof_stairs",
    "betternether:willow_roof_slab",

    "betternether:wart_planks",
    "betternether:wart_fence",
    "betternether:wart_gate",
    "betternether:wart_stairs",
    "betternether:wart_slab",
    "betternether:wart_button",
    "betternether:wart_plate",
    "betternether:wart_trapdoor",
    "betternether:wart_door",
    "betternether:wart_chest",
    "betternether:wart_barrel",
    "betternether:wart_roof_stairs",
    "betternether:wart_roof_slab",

    "betternether:rubeus_planks",
    "betternether:rubeus_fence",
    "betternether:rubeus_gate",
    "betternether:rubeus_stairs",
    "betternether:rubeus_slab",
    "betternether:rubeus_button",
    "betternether:rubeus_plate",
    "betternether:rubeus_trapdoor",
    "betternether:rubeus_door",
    "betternether:rubeus_chest",
    "betternether:rubeus_barrel",
    "betternether:rubeus_roof_stairs",
    "betternether:rubeus_roof_slab",

    "betternether:anchor_tree_planks",
    "betternether:anchor_tree_fence",
    "betternether:anchor_gate",
    "betternether:anchor_tree_stairs",
    "betternether:anchor_tree_slab",
    "betternether:anchor_tree_button",
    "betternether:anchor_tree_plate",
    "betternether:anchor_tree_trapdoor",
    "betternether:anchor_tree_door",
    "betternether:anchor_tree_chest",
    "betternether:anchor_tree_barrel",
    "betternether:anchor_tree_roof_stairs",
    "betternether:anchor_tree_roof_slab",

    "betternether:nether_sakura_planks",
    "betternether:nether_sakura_fence",
    "betternether:nether_sakura_gate",
    "betternether:nether_sakura_stairs",
    "betternether:nether_sakura_slab",
    "betternether:nether_sakura_button",
    "betternether:nether_sakura_plate",
    "betternether:nether_sakura_trapdoor",
    "betternether:nether_sakura_door",
    "betternether:nether_sakura_chest",
    "betternether:nether_sakura_barrel",
    "betternether:nether_sakura_roof_stairs",
    "betternether:nether_sakura_roof_slab",

    "betternether:nether_mushroom_planks",
    "betternether:nether_mushroom_fence",
    "betternether:nethe_mushroom_gate",
    "betternether:nether_mushroom_stairs",
    "betternether:nether_mushroom_slab",
    "betternether:nether_mushroom_button",
    "betternether:nether_mushroom_plate",
    "betternether:nether_mushroom_trapdoor",
    "betternether:nether_mushroom_door",
    "betternether:nether_mushroom_chest",
    "betternether:nether_mushroom_barrel",
    "betternether:nether_mushroom_roof_stairs",
    "betternether:nether_mushroom_roof_slab",

    "betternether:mushroom_fir_planks",
    "betternether:mushroom_fir_fence",
    "betternether:mushroom_fir_gate",
    "betternether:mushroom_fir_stairs",
    "betternether:mushroom_fir_slab",
    "betternether:mushroom_fir_button",
    "betternether:mushroom_fir_plate",
    "betternether:mushroom_fir_trapdoor",
    "betternether:mushroom_fir_door",
    "betternether:mushroom_fir_chest",
    "betternether:mushroom_fir_barrel",
    "betternether:mushroom_fir_roof_stairs",
    "betternether:mushroom_fir_roof_slab",
  ];

  items.forEach((item) => {
    event.add("minecraft:non_flammable_wood", item);
  });
}

function registerImmersiveWeatheringFlammable(event) {
  const items = [
    {
      item: "minecraft:cherry_fence",
      type: "fences",
    },
    {
      item: "minecraft:bamboo_fence",
      type: "fences",
    },

    // Bewitchment: Juniper Wood
    {
      item: "bewitchment:juniper_fence",
      type: "fences",
    },
    {
      item: "bewitchment:juniper_fence_gate",
      type: "fence_gates",
    },
    {
      item: "bewitchment:juniper_slab",
      type: "slabs",
    },
    {
      item: "bewitchment:juniper_stairs",
      type: "stairs",
    },
    {
      item: "bewitchment:juniper_planks",
      type: "planks",
    },

    // Bewitchment: Cypress Wood
    {
      item: "bewitchment:cypress_fence",
      type: "fences",
    },
    {
      item: "bewitchment:cypress_fence_gate",
      type: "fence_gates",
    },
    {
      item: "bewitchment:cypress_slab",
      type: "slabs",
    },
    {
      item: "bewitchment:cypress_stairs",
      type: "stairs",
    },
    {
      item: "bewitchment:cypress_planks",
      type: "planks",
    },

    // Bewitchment: Elder Wood
    {
      item: "bewitchment:elder_fence",
      type: "fences",
    },
    {
      item: "bewitchment:elder_fence_gate",
      type: "fence_gates",
    },
    {
      item: "bewitchment:elder_slab",
      type: "slabs",
    },
    {
      item: "bewitchment:elder_stairs",
      type: "stairs",
    },
    {
      item: "bewitchment:elder_planks",
      type: "planks",
    },

    // Bewitchment: Dragon's Blood Wood
    {
      item: "bewitchment:dragons_blood_fence",
      type: "fences",
    },
    {
      item: "bewitchment:dragons_blood_fence_gate",
      type: "fence_gates",
    },
    {
      item: "bewitchment:dragons_blood_slab",
      type: "slabs",
    },
    {
      item: "bewitchment:dragons_blood_stairs",
      type: "stairs",
    },
    {
      item: "bewitchment:dragons_blood_planks",
      type: "planks",
    },

    // Better Archeology: Rotten wood
    {
      item: "betterarcheology:rotten_fence",
      type: "fences",
    },
    {
      item: "betterarcheology:rotten_fence_gate",
      type: "fence_gates",
    },
    {
      item: "betterarcheology:rotten_slab",
      type: "slabs",
    },
    {
      item: "betterarcheology:rotten_stairs",
      type: "stairs",
    },
    {
      item: "betterarcheology:rotten_planks",
      type: "planks",
    },

    // Better End: Pythaendron
    {
      item: "betterend:pythadendron_fence",
      type: "fences",
    },
    {
      item: "betterend:pythadendron_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:pythadendron_slab",
      type: "slabs",
    },
    {
      item: "betterend:pythadendron_stairs",
      type: "stairs",
    },
    {
      item: "betterend:pythadendron_planks",
      type: "planks",
    },

    // Better End: Dragon Tree
    {
      item: "betterend:dragon_tree_fence",
      type: "fences",
    },
    {
      item: "betterend:dragon_tree_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:dragon_tree_slab",
      type: "slabs",
    },
    {
      item: "betterend:dragon_tree_stairs",
      type: "stairs",
    },
    {
      item: "betterend:dragon_tree_planks",
      type: "planks",
    },

    // Better End: Helix Tree
    {
      item: "betterend:helix_tree_fence",
      type: "fences",
    },
    {
      item: "betterend:helix_tree_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:helix_tree_slab",
      type: "slabs",
    },
    {
      item: "betterend:helix_tree_stairs",
      type: "stairs",
    },
    {
      item: "betterend:helix_tree_planks",
      type: "planks",
    },

    // Better End: Umbrella Tree
    {
      item: "betterend:umbrella_tree_fence",
      type: "fences",
    },
    {
      item: "betterend:umbrella_tree_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:umbrella_tree_slab",
      type: "slabs",
    },
    {
      item: "betterend:umbrella_tree_stairs",
      type: "stairs",
    },
    {
      item: "betterend:umbrella_tree_planks",
      type: "planks",
    },

    // Better End: Mossy Glowshroom
    {
      item: "betterend:mossy_glowshroom_fence",
      type: "fences",
    },
    {
      item: "betterend:mossy_glowshroom_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:mossy_glowshroom_slab",
      type: "slabs",
    },
    {
      item: "betterend:mossy_glowshroom_stairs",
      type: "stairs",
    },
    {
      item: "betterend:mossy_glowshroom_planks",
      type: "planks",
    },

    // Better End: Tenanea
    {
      item: "betterend:tenanea_fence",
      type: "fences",
    },
    {
      item: "betterend:tenanea_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:tenanea_slab",
      type: "slabs",
    },
    {
      item: "betterend:tenanea_stairs",
      type: "stairs",
    },
    {
      item: "betterend:tenanea_planks",
      type: "planks",
    },

    // Better End: Jellyshroom
    {
      item: "betterend:jellyshroom_fence",
      type: "fences",
    },
    {
      item: "betterend:jellyshroom_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:jellyshroom_slab",
      type: "slabs",
    },
    {
      item: "betterend:jellyshroom_stairs",
      type: "stairs",
    },
    {
      item: "betterend:jellyshroom_planks",
      type: "planks",
    },

    // Better End: Lucernia
    {
      item: "betterend:lucernia_fence",
      type: "fences",
    },
    {
      item: "betterend:lucernia_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:lucernia_slab",
      type: "slabs",
    },
    {
      item: "betterend:lucernia_stairs",
      type: "stairs",
    },
    {
      item: "betterend:lucernia_planks",
      type: "planks",
    },

    // Better End: Lacugrove
    {
      item: "betterend:lacugrove_fence",
      type: "fences",
    },
    {
      item: "betterend:lacugrove_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:lacugrove_slab",
      type: "slabs",
    },
    {
      item: "betterend:lacugrove_stairs",
      type: "stairs",
    },
    {
      item: "betterend:lacugrove_planks",
      type: "planks",
    },

    // Better End: End Lotus
    {
      item: "betterend:end_lotus_fence",
      type: "fences",
    },
    {
      item: "betterend:end_lotus_gate",
      type: "fence_gates",
    },
    {
      item: "betterend:end_lotus_slab",
      type: "slabs",
    },
    {
      item: "betterend:end_lotus_stairs",
      type: "stairs",
    },
    {
      item: "betterend:end_lotus_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Fir
    {
      item: "biomesoplenty:fir_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:fir_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:fir_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:fir_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:fir_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Pine
    {
      item: "biomesoplenty:pine_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:pine_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:pine_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:pine_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:pine_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Magic
    {
      item: "biomesoplenty:magic_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:magic_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:magic_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:magic_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:magic_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Redwood
    {
      item: "biomesoplenty:redwood_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:redwood_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:redwood_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:redwood_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:redwood_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Mahogany
    {
      item: "biomesoplenty:mahogany_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:mahogany_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:mahogany_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:mahogany_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:mahogany_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Jacaranda
    {
      item: "biomesoplenty:jacaranda_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:jacaranda_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:jacaranda_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:jacaranda_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:jacaranda_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Palm
    {
      item: "biomesoplenty:palm_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:palm_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:palm_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:palm_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:palm_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Willow
    {
      item: "biomesoplenty:willow_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:willow_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:willow_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:willow_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:willow_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Dead
    {
      item: "biomesoplenty:dead_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:dead_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:dead_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:dead_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:dead_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Umbran
    {
      item: "biomesoplenty:umbran_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:umbran_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:umbran_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:umbran_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:umbran_planks",
      type: "planks",
    },

    // Biomes'o Plenty: Empyreal
    {
      item: "biomesoplenty:empyreal_fence",
      type: "fences",
    },
    {
      item: "biomesoplenty:empyreal_fence_gate",
      type: "fence_gates",
    },
    {
      item: "biomesoplenty:empyreal_slab",
      type: "slabs",
    },
    {
      item: "biomesoplenty:empyreal_stairs",
      type: "stairs",
    },
    {
      item: "biomesoplenty:empyreal_planks",
      type: "planks",
    },
  ];

  items.forEach((item) => {
    addImmersiveWeatheringFlammable(event, item.item, item.type);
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
    "bno:nether_iron_ore",
    "bno:nether_coal_ore",
    "bno:nether_copper_ore",
    "bno:nether_diamond_ore",
    "bno:nether_redstone_ore",
    "bno:nether_emerald_ore",
    "bno:nether_lapis_ore",
    "bno:nether_zinc_ore",
    "bno:nether_tin_ore",
    "bno:nether_silver_ore",
    "bno:nether_osmium_ore",
  ];

  const endOres = [
    "beo:end_iron_ore",
    "beo:end_coal_ore",
    "beo:end_copper_ore",
    "beo:end_diamond_ore",
    "beo:end_redstone_ore",
    "beo:end_emerald_ore",
    "beo:end_lapis_ore",
    "beo:end_gold_ore",
    "beo:end_zinc_ore",
    "beo:end_tin_ore",
    "beo:end_silver_ore",
    "beo:end_osmium_ore",
  ];

  addMissingDimensionOres(event, "nether", netherOres);
  addMissingDimensionOres(event, "end", endOres);
}

ServerEvents.tags("item", (event) => {
  registerOresTags(event);
  registerOriginsMeat(event);
  registerEggs(event);
  registerImmersiveWeatheringFlammable(event);
  registerNonFlammableWoods(event);
  event.add("origins:shield", "endermanoverhaul:corrupted_shield");
  event.add("origins:shield", "mythicmetals:stormyx_shield");
  event.add("bewitchment:barks", "#immersive_weathering:bark");
  addSaltTags(event, "bewitchment:salt");
  // event.add("minecraft:stone_crafting_material", "minecraft:netherrack");
});

ServerEvents.tags("block", (event) => {
  registerOriginsStrongArmsBlocks(event);
  registerCompostTag(event);
});
