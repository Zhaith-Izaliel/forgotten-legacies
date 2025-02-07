import mods.create.CrushingManager;
import mods.create.SplashingManager;
import crafttweaker.api.util.random.Percentaged;
import crafttweaker.api.item.IItemStack;
import crafttweaker.api.ingredient.IIngredient;
import stdlib.List;

public class OreCrushingRecipe {
    private var name as string;
    private var input as IIngredient;
    private var output as IItemStack;
    private var stone as IItemStack;
    private var count as int;
    private var bonus as Percentaged<IItemStack> = <item:minecraft:air>;
    private var duration as int = 350;
    
    public this(name as string, input as IIngredient, output as IItemStack, count as int, stone as IItemStack, bonus as Percentaged<IItemStack> = (<item:minecraft:air> % 0), duration as int = 350) {
        this.name = name;
        this.input = input;
        this.output = output;
        this.stone = stone;
        this.count = count;
        this.bonus = bonus;
        this.duration = duration;
    }

    public registerRecipe() as void {
        var countedOutput as Percentaged<IItemStack> = (this.output * this.count) % 100; 
        var result = new List<Percentaged<IItemStack>>();
        
        result.add(countedOutput);
        result.add(this.output % 25); 
        result.add(this.stone % 12.5); 
        result.add(<item:create:experience_nugget> % 75);

        if !this.bonus.getData().empty {
            result.add(this.bonus);
        }
            
        <recipetype:create:crushing>.addRecipe(this.name, result as List<Percentaged<IItemStack>>, this.input, this.duration);
    }
}


# Crushing Recipes

var crushingRecipes as OreCrushingRecipe[] = [
    new OreCrushingRecipe(
        "crushing_end_zinc_ore",
        <item:beo:end_zinc_ore>,
        <item:create:crushed_raw_zinc>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_zinc_ore",
        <item:bno:nether_zinc_ore>,
        <item:create:crushed_raw_zinc>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_tin_ore",
        <item:beo:end_tin_ore>,
        <item:create:crushed_raw_tin>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_tin_ore",
        <item:bno:nether_tin_ore>,
        <item:create:crushed_raw_tin>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_osmium_ore",
        <item:beo:end_osmium_ore>,
        <item:create:crushed_raw_osmium>,
        2,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_osmium_ore",
        <item:bno:nether_osmium_ore>,
        <item:create:crushed_raw_osmium>,
        2,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_silver_ore",
        <item:beo:end_silver_ore>,
        <item:create:crushed_raw_silver>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_silver_ore",
        <item:bno:nether_silver_ore>,
        <item:create:crushed_raw_silver>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_nether_iron_ore",
        <item:bno:nether_iron_ore>,
        <item:create:crushed_raw_iron>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_iron_ore",
        <item:beo:end_iron_ore>,
        <item:create:crushed_raw_iron>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_end_copper_ore",
        <item:beo:end_copper_ore>,
        <item:create:crushed_raw_copper>,
        8,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_copper_ore",
        <item:bno:nether_copper_ore>,
        <item:create:crushed_raw_copper>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_gold_ore",
        <item:beo:end_gold_ore>,
        <item:create:crushed_raw_gold>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_end_coal_ore",
        <item:beo:end_coal_ore>,
        <item:minecraft:coal>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_coal_ore",
        <item:bno:nether_coal_ore>,
        <item:minecraft:coal>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_redstone_ore",
        <item:beo:end_redstone_ore>,
        <item:minecraft:redstone>,
        8,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_redstone_ore",
        <item:bno:nether_redstone_ore>,
        <item:minecraft:redstone>,
        8,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_emerald_ore",
        <item:beo:end_emerald_ore>,
        <item:minecraft:emerald>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_emerald_ore",
        <item:bno:nether_emerald_ore>,
        <item:minecraft:emerald>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_diamond_ore",
        <item:beo:end_diamond_ore>,
        <item:minecraft:diamond>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_diamond_ore",
        <item:bno:nether_diamond_ore>,
        <item:minecraft:diamond>,
        3,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_end_lapis_ore",
        <item:beo:end_lapis_ore>,
        <item:minecraft:lapis_lazuli>,
        14,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_lapis_ore",
        <item:bno:nether_lapis_ore>,
        <item:minecraft:lapis_lazuli>,
        14,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_adamantite_ore",
        <item:mythicmetals:adamantite_ore>,
        <item:mythicmetals:raw_adamantite>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_adamantite_ore",
        <item:mythicmetals:deepslate_adamantite_ore>,
        <item:mythicmetals:raw_adamantite>,
        2,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_aquarium_ore",
        <item:mythicmetals:aquarium_ore>,
        <item:mythicmetals:raw_aquarium>,
        2,
        <item:minecraft:cobblestone>,
        (<item:mythicmetals:aquarium_pearl> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_banglum_ore",
        <item:mythicmetals:banglum_ore>,
        <item:mythicmetals:raw_banglum>,
        2,
        <item:minecraft:cobblestone>,
        (<item:mythicmetals:banglum_chunk> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_nether_banglum_ore",
        <item:mythicmetals:nether_banglum_ore>,
        <item:mythicmetals:raw_banglum>,
        2,
        <item:minecraft:netherrack>,
        (<item:mythicmetals:banglum_chunk> % 7)
    ),
    new OreCrushingRecipe(
        "crushing_carmot_ore",
        <item:mythicmetals:carmot_ore>,
        <item:mythicmetals:raw_carmot>,
        1,
        <item:minecraft:cobblestone>,
        (<item:mythicmetals:carmot_stone> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_carmot_ore",
        <item:mythicmetals:deepslate_carmot_ore>,
        <item:mythicmetals:raw_carmot>,
        1,
        <item:minecraft:cobbled_deepslate>,
        (<item:mythicmetals:carmot_stone> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_stormyx_ore",
        <item:mythicmetals:stormyx_ore>,
        <item:mythicmetals:raw_stormyx>,
        1,
        <item:minecraft:netherrack>,
        (<item:mythicmetals:stormyx_shell> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_blackstone_stormyx_ore",
        <item:mythicmetals:blackstone_stormyx_ore>,
        <item:mythicmetals:raw_stormyx>,
        1,
        <item:minecraft:blackstone>,
        (<item:mythicmetals:stormyx_shell> % 5)
    ),
    new OreCrushingRecipe(
        "crushing_tin_ore",
        <item:mythicmetals:tin_ore>,
        <item:create:crushed_raw_tin>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_osmium_ore",
        <item:mythicmetals:osmium_ore>,
        <item:create:crushed_raw_osmium>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_silver_ore",
        <item:mythicmetals:silver_ore>,
        <item:create:crushed_raw_silver>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_manganese_ore",
        <item:mythicmetals:manganese_ore>,
        <item:mythicmetals:raw_manganese>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_quadrillum_ore",
        <item:mythicmetals:quadrillum_ore>,
        <item:mythicmetals:raw_quadrillum>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_midas_gold_ore",
        <item:mythicmetals:midas_gold_ore>,
        <item:mythicmetals:raw_midas_gold>,
        2,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_palladium_ore",
        <item:mythicmetals:palladium_ore>,
        <item:mythicmetals:raw_palladium>,
        1,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_kyber_ore",
        <item:mythicmetals:kyber_ore>,
        <item:mythicmetals:raw_kyber>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_calcite_kyber_ore",
        <item:mythicmetals:calcite_kyber_ore>,
        <item:mythicmetals:raw_kyber>,
        1,
        <item:minecraft:calcite>
    ),
    new OreCrushingRecipe(
        "crushing_starrite_ore",
        <item:mythicmetals:starrite_ore>,
        <item:mythicmetals:starrite>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_calcite_starrite_ore",
        <item:mythicmetals:calcite_starrite_ore>,
        <item:mythicmetals:starrite>,
        1,
        <item:minecraft:calcite>
    ),
    new OreCrushingRecipe(
        "crushing_end_stone_starrite_ore",
        <item:mythicmetals:end_stone_starrite_ore>,
        <item:mythicmetals:starrite>,
        1,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_mythril_ore",
        <item:mythicmetals:mythril_ore>,
        <item:mythicmetals:raw_mythril>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_mythril_ore",
        <item:mythicmetals:deepslate_mythril_ore>,
        <item:mythicmetals:raw_mythril>,
        1,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_orichalcum_ore",
        <item:mythicmetals:orichalcum_ore>,
        <item:mythicmetals:raw_orichalcum>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_orichalcum_ore",
        <item:mythicmetals:deepslate_orichalcum_ore>,
        <item:mythicmetals:raw_orichalcum>,
        1,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_tuff_orichalcum_ore",
        <item:mythicmetals:tuff_orichalcum_ore>,
        <item:mythicmetals:raw_orichalcum>,
        1,
        <item:minecraft:tuff>
    ),
    new OreCrushingRecipe(
        "crushing_smooth_basalt_orichalcum_ore",
        <item:mythicmetals:smooth_basalt_orichalcum_ore>,
        <item:mythicmetals:raw_orichalcum>,
        1,
        <item:minecraft:basalt>
    ),
    new OreCrushingRecipe(
        "crushing_morkite_ore",
        <item:mythicmetals:morkite_ore>,
        <item:mythicmetals:morkite>,
        2,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_morkite_ore",
        <item:mythicmetals:deepslate_morkite_ore>,
        <item:mythicmetals:morkite>,
        2,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_prometheum_ore",
        <item:mythicmetals:prometheum_ore>,
        <item:mythicmetals:raw_prometheum>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_prometheum_ore",
        <item:mythicmetals:deepslate_prometheum_ore>,
        <item:mythicmetals:raw_prometheum>,
        1,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_runite_ore",
        <item:mythicmetals:runite_ore>,
        <item:mythicmetals:raw_runite>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_runite_ore",
        <item:mythicmetals:deepslate_runite_ore>,
        <item:mythicmetals:raw_runite>,
        1,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_unobtainium_ore",
        <item:mythicmetals:unobtainium_ore>,
        <item:mythicmetals:unobtainium>,
        1,
        <item:minecraft:cobblestone>
    ),
    new OreCrushingRecipe(
        "crushing_deepslate_unobtainium_ore",
        <item:mythicmetals:deepslate_unobtainium_ore>,
        <item:mythicmetals:unobtainium>,
        1,
        <item:minecraft:cobbled_deepslate>
    ),
    new OreCrushingRecipe(
        "crushing_thallasium_ore",
        <item:betterend:thallasium_ore>,
        <item:betterend:thallasium_raw>,
        3,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_amber_ore",
        <item:betterend:amber_ore>,
        <item:betterend:raw_amber>,
        4,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_ender_ore",
        <item:betterend:ender_ore>,
        <item:betterend:ender_shard>,
        4,
        <item:minecraft:end_stone>
    ),
    new OreCrushingRecipe(
        "crushing_nether_ruby_ore",
        <item:betternether:nether_ruby_ore>,
        <item:betternether:nether_ruby>,
        4,
        <item:minecraft:netherrack>
    ),
    new OreCrushingRecipe(
        "crushing_cincinnacite_ore",
        <item:betternether:cincinnasite_ore>,
        <item:betternether:cincinnasite>,
        3,
        <item:minecraft:netherrack>
    ),
];

for recipe in crushingRecipes {
    recipe.registerRecipe();
}

<recipetype:create:crushing>.addRecipe("crushing_ender_shard", [<item:betterend:ender_dust>, <item:betterend:ender_dust> % 12.5], <item:betterend:ender_shard>, 350);
<recipetype:create:crushing>.addRecipe("crushing_ender_pearl", [<item:betterend:ender_dust> * 2, <item:betterend:ender_shard> % 12.5], <item:minecraft:ender_pearl>, 350);

// Splashing

<recipetype:create:splashing>.addRecipe("splashing_rotten_log", [<item:betterarcheology:rotten_log> % 80], <tag:items:minecraft:logs>);

// Pressing

<recipetype:create:pressing>.addRecipe("pressing_thallasium_plate", [<item:betterend:thallasium_forged_plate>], <item:betterend:thallasium_ingot>);
<recipetype:create:pressing>.addRecipe("pressing_terminite_plate", [<item:betterend:terminite_forged_plate>], <item:betterend:terminite_ingot>);
<recipetype:create:pressing>.addRecipe("pressing_aeternium_plate", [<item:betterend:aeternium_forged_plate>], <item:betterend:aeternium_ingot>);

// Mixing

<recipetype:create:mixing>.addRecipe("mixing_aeternium", <constant:create:heat_condition:superheated>, [<item:betterend:aeternium_ingot>], [<item:betterend:terminite_ingot>, <item:minecraft:netherite_ingot>]);
<recipetype:create:mixing>.addRecipe("mixing_terminite", <constant:create:heat_condition:superheated>, [<item:betterend:terminite_ingot>], [<tag:items:c:iron_ingots>, <item:betterend:ender_dust>]);
