ServerEvents.recipes((event) => {
  event.smelting("farmersdelight:fried_egg", "#c:eggs");
  event.smoking("farmersdelight:fried_egg", "#c:eggs");
  event.campfireCooking("farmersdelight:fried_egg", "#c:eggs");
});
