# loader tags

import crafttweaker.api.resource.ResourceLocation;

var solidLeaves = [
	new ResourceLocation("betterend", "helix_tree_leaves"),	
	new ResourceLocation("betterend", "umbrella_tree_membrane")
];

<tag:blocks:passablefoliage:passables>.removeId(solidLeaves);
