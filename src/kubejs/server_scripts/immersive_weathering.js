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
      modId: "bewitchment",
      item: "juniper",
    },
    {
      modId: "bewitchment",
      item: "cypress",
    },
    {
      modId: "bewitchment",
      item: "elder",
    },
    {
      modId: "bewitchment",
      item: "dragons_blood",
    },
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

ServerEvents.recipes((event) => {
  registerBarkRecipe(event);
});
