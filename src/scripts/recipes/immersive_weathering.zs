import crafttweaker.api.item.IItemStack;
import crafttweaker.api.ingredient.IIngredient;
import crafttweaker.api.bracket.BracketHandlers;

public class BarkRecipesRegister {
    private var modId as string;
    private var woodType as string;

    public this(modId as string, woodType as string) {
        this.modId = modId;
        this.woodType = woodType;
    }

    public registerRecipes() as void {
        var strippedLogToLogName = this.modId + "/" + this.woodType + "_bark_from_stripped_log_to_log";
        var logToWoodName = this.modId + "/" + this.woodType + "_bark_from_log_to_wood";
        var strippedWoodToWoodName = this.modId + "/" + this.woodType + "_bark_from_stripped_wood_to_wood";

        var barkId = "immersive_weathering:" + this.modId + "/" + this.woodType + "_bark";
        
        var strippedLogId = this.modId + ":stripped_" + this.woodType + "_log";
        var logId = this.modId + ":" + this.woodType + "_log";
        var woodId = this.modId + ":" + this.woodType + "_wood";
        var strippedWoodId = this.modId + ":stripped_" + this.woodType + "_wood";

        if (woodType == "florus") {
            logId = this.modId + ":" + this.woodType + "_stem";
            strippedLogId = this.modId + ":stripped_" + this.woodType + "_stem";
        }

        if (modId == "betternether") || (woodType == "hellbark") {
            barkId = "immersive_weathering:" + this.modId + "/" + this.woodType + "_scales";
        }
        
        if (modId == "betterend") || (modId == "betternether") {
            strippedLogId = this.modId + ":" + this.woodType + "_stripped_log";
            logId = this.modId + ":" + this.woodType + "_log";
            woodId = this.modId + ":" + this.woodType + "_bark";
            strippedWoodId = this.modId + ":" + this.woodType + "_stripped_bark";
        }

        craftingTable.addShapeless(strippedLogToLogName, BracketHandlers.getItem(logId), [BracketHandlers.getItem(strippedLogId), BracketHandlers.getItem(barkId)]);

        craftingTable.addShapeless(logToWoodName, BracketHandlers.getItem(woodId), [BracketHandlers.getItem(logId), BracketHandlers.getItem(barkId)]);

        craftingTable.addShapeless(strippedWoodToWoodName, BracketHandlers.getItem(woodId), [BracketHandlers.getItem(strippedWoodId), BracketHandlers.getItem(barkId)]);

    }
}

var items as BarkRecipesRegister[] = [
    new BarkRecipesRegister("betterend", "end_lotus"),
    new BarkRecipesRegister("betterend", "jellyshroom"),
    new BarkRecipesRegister("betterend", "lucernia"),
    new BarkRecipesRegister("betterend", "mossy_glowshroom"),
    new BarkRecipesRegister("betterend", "pythadendron"),
    new BarkRecipesRegister("betterend", "dragon_tree"),
    new BarkRecipesRegister("betterend", "helix_tree"),
    new BarkRecipesRegister("betterend", "lacugrove"),
    new BarkRecipesRegister("betterend", "tenanea"),
    new BarkRecipesRegister("betterend", "umbrella_tree"),

    new BarkRecipesRegister("betternether", "anchor_tree"),
    new BarkRecipesRegister("betternether", "mushroom_fir"),
    new BarkRecipesRegister("betternether", "nether_sakura"),
    new BarkRecipesRegister("betternether", "rubeus"),
    new BarkRecipesRegister("betternether", "stalagnate"),
    new BarkRecipesRegister("betternether", "wart"),
    new BarkRecipesRegister("betternether", "willow"),

    new BarkRecipesRegister("biomesoplenty", "dead"),
    new BarkRecipesRegister("biomesoplenty", "empyreal"),
    new BarkRecipesRegister("biomesoplenty", "fir"),
    new BarkRecipesRegister("biomesoplenty", "hellbark"),
    new BarkRecipesRegister("biomesoplenty", "jacaranda"),
    new BarkRecipesRegister("biomesoplenty", "magic"),
    new BarkRecipesRegister("biomesoplenty", "mahogany"),
    new BarkRecipesRegister("biomesoplenty", "maple"),
    new BarkRecipesRegister("biomesoplenty", "palm"),
    new BarkRecipesRegister("biomesoplenty", "pine"),
    new BarkRecipesRegister("biomesoplenty", "redwood"),
    new BarkRecipesRegister("biomesoplenty", "umbran"),
    new BarkRecipesRegister("biomesoplenty", "willow"),

    new BarkRecipesRegister("biomeswevegone", "aspen"),
    new BarkRecipesRegister("biomeswevegone", "baobab"),
    new BarkRecipesRegister("biomeswevegone", "blue_enchanted"),
    new BarkRecipesRegister("biomeswevegone", "cika"),
    new BarkRecipesRegister("biomeswevegone", "cypress"),
    new BarkRecipesRegister("biomeswevegone", "ebony"),
    new BarkRecipesRegister("biomeswevegone", "fir"),
    new BarkRecipesRegister("biomeswevegone", "florus"),
    new BarkRecipesRegister("biomeswevegone", "green_enchanted"),
    new BarkRecipesRegister("biomeswevegone", "holly"),
    new BarkRecipesRegister("biomeswevegone", "ironwood"),
    new BarkRecipesRegister("biomeswevegone", "jacaranda"),
    new BarkRecipesRegister("biomeswevegone", "mahogany"),
    new BarkRecipesRegister("biomeswevegone", "maple"),
    new BarkRecipesRegister("biomeswevegone", "palm"),
    new BarkRecipesRegister("biomeswevegone", "pine"),
    new BarkRecipesRegister("biomeswevegone", "rainbow_eucalyptus"),
    new BarkRecipesRegister("biomeswevegone", "redwood"),
    new BarkRecipesRegister("biomeswevegone", "sakura"),
    new BarkRecipesRegister("biomeswevegone", "skyris"),
    new BarkRecipesRegister("biomeswevegone", "white_mangrove"),
    new BarkRecipesRegister("biomeswevegone", "willow"),
    new BarkRecipesRegister("biomeswevegone", "witch_hazel"),
    new BarkRecipesRegister("biomeswevegone", "zelkova"),

    new BarkRecipesRegister("paradise_lost", "aurel"),
    new BarkRecipesRegister("paradise_lost", "mother_aurel"),
    new BarkRecipesRegister("paradise_lost", "orange"),
    new BarkRecipesRegister("paradise_lost", "wisteria"),

    new BarkRecipesRegister("bewitchment", "cypress"),
    new BarkRecipesRegister("bewitchment", "dragons_blood"),
    new BarkRecipesRegister("bewitchment", "elder"),
    new BarkRecipesRegister("bewitchment", "juniper")
];

for item in items {
    item.registerRecipes();
}
