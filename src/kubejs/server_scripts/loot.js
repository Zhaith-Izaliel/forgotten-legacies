LootJS.modifiers((event) => {
  event.addBlockLootModifier("bno:nether_zinc_ore").pool((p) => {
    p.addLoot(LootEntry.of("create:raw_zinc"));
    p.applyOreBonus("minecraft:fortune");
  });

  event.addBlockLootModifier("beo:end_zinc_ore").pool((p) => {
    p.addLoot(LootEntry.of("create:raw_zinc"));
    p.applyOreBonus("minecraft:fortune");
  });
});
