ServerEvents.recipes((event) => {
  event.smelting("farmersdelight:fried_egg", "#c:eggs");
  event.smoking("farmersdelight:fried_egg", "#c:eggs");
  event.campfireCooking("farmersdelight:fried_egg", "#c:eggs");
  event.custom({
    type: "farmersdelight:cooking",
    recipe_book_tab: "misc", // meals, drinks or misc
    ingredients: [
      {
        item: "minecraft:water_bucket",
      },
    ],
    experience: 0.2,
    result: {
      item: "bewitchment:salt",
      count: 4,
    },
    cookingtime: 350,
  });
});
