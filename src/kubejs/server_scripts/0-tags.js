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
});
