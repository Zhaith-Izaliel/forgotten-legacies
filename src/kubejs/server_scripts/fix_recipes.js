ServerEvents.recipes((event) => {
  event.shaped(
    "minecraft:furnace",
    // prettier-ignore
    [
      "AAA", 
      "A A", 
      "AAA"
    ],
    {
      A: "minecraft:cobblestone",
    },
  );
});
