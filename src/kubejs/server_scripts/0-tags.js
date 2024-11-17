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
    event.add(`immersive_weathering:flammable_${item.type}`, item.item);
  });
}

ServerEvents.tags("item", (event) => {
  registerImmersiveWeatheringFlammable(event);
  // event.remove("c:diamond_ores", "beo:end_gold_ore");
});
