function addOreLoot(event, block, item) {
  event.addBlockLootModifier(block).pool((p) => {
    p.addLoot(LootEntry.of(item));
    p.applyOreBonus("minecraft:fortune");
  });
}

function registerMissingLootOres(event) {
  const ores = [
    {
      item: "create:raw_zinc",
      block: "bno:nether_zinc_ore",
    },
    {
      item: "create:raw_zinc",
      block: "beo:end_zinc_ore",
    },
    {
      item: "mythicmetals:raw_silver",
      block: "bno:nether_silver_ore",
    },
    {
      item: "mythicmetals:raw_silver",
      block: "beo:end_silver_ore",
    },
    {
      item: "mythicmetals:raw_osmium",
      block: "bno:nether_osmium_ore",
    },
    {
      item: "mythicmetals:raw_osmium",
      block: "beo:end_osmium_ore",
    },
    {
      item: "mythicmetals:raw_tin",
      block: "bno:nether_tin_ore",
    },
    {
      item: "mythicmetals:raw_tin",
      block: "beo:end_tin_ore",
    },
  ];

  ores.forEach((ore) => {
    addOreLoot(event, ore.block, ore.item);
  });
}

LootJS.modifiers((event) => {
  registerMissingLootOres(event);
});
