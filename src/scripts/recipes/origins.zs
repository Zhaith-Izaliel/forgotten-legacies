// Origin Orb
craftingTable.addShaped("orb_of_origins",
	<item:origins:orb_of_origin>,
	[
		[<item:minecraft:echo_shard>,<item:minecraft:diamond>,<item:minecraft:echo_shard>],
		[<item:minecraft:amethyst_shard>,<item:minecraft:ender_pearl>,<item:minecraft:amethyst_shard>],
		[<item:minecraft:echo_shard>,<item:minecraft:diamond>,<item:minecraft:echo_shard>],
	]
);

// End Crystal craft for origins spawning in The End
craftingTable.addShaped("end_origin_end_crystal",
	<item:minecraft:end_crystal>,
	[
		[<item:minecraft:glass>,<item:minecraft:glass>,<item:minecraft:glass>],
		[<item:minecraft:glass>,<item:minecraft:ender_eye>,<item:minecraft:glass>],
		[<item:minecraft:glass>,<item:minecraft:shulker_shell>,<item:minecraft:glass>],
	]
);

// Obsidian craft for origins spawning in The End
craftingTable.addShaped("end_origin_obsidian",
	<item:minecraft:obsidian>,
	[
		[<item:betterend:dense_emerald_ice>,<item:betterend:dense_emerald_ice>,<item:minecraft:echo_shard>],
		[<item:betterend:dense_emerald_ice>,<item:minecraft:ender_eye>,<item:minecraft:echo_shard>],
		[<item:betterend:dense_emerald_ice>,<item:minecraft:echo_shard>,<item:minecraft:echo_shard>],
	]
);

smithing.addTransformRecipe("overworld_echo_shard", <item:minecraft:echo_shard>, <item:minecraft:diamond>, <item:minecraft:amethyst_shard>, <item:minecraft:sculk>);
smithing.addTransformRecipe("end_origins_echo_shard", <item:minecraft:echo_shard>, <item:minecraft:diamond>, <item:betterend:thallasium_forged_plate>, <item:betterend:ender_shard>);
smithing.addTransformRecipe("nether_origins_echo_shard", <item:minecraft:echo_shard>, <item:minecraft:diamond>, <item:betternether:cincinnasite_ingot>, <item:betternether:nether_ruby>);
