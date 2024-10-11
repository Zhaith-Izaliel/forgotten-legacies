ServerEvents.recipes((event) => {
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
});
