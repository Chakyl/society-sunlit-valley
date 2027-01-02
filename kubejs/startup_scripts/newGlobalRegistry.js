// priority: -20
/**
 * Runs file related datagen scripts. These files are not included in the final pakku build
 */
global.RUN_DATAGEN = true;
/**
 * Same as the above but I put dialog files in society tweaks since there's like 2k of them
 */
global.RUN_NPC_DIALOG_DATAGEN = false;

global.CROP_DEFINITIONS = [
    // Vegetables
    { item: "veggiesdelight:turnip", storageBlock: "veggiesdelight:turnip_crate", dropCount: 1, growDays: 4, seasons: ["spring"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:turnip_crop", seed: "veggiesdelight:turnip_seeds" },
    { item: "veggiesdelight:cauliflower", storageBlock: "veggiesdelight:cauliflower_crate", dropCount: 1, growDays: 10, seasons: ["spring"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:cauliflower_crop", seed: "veggiesdelight:cauliflower_seeds" },
    { item: "minecraft:potato", storageBlock: "farmersdelight:potato_crate", dropCount: [3, 6], growDays: 7, seasons: ["spring"], products: ["preserves", "pickle", "wine"], wine: "kaleidoscope_tavern:vodka", classifications: ["vegetable"], cropBlock: "minecraft:potatoes", seed: "society:potato_seeds" },
    { item: "farmersdelight:onion", storageBlock: "farmersdelight:onion_crate", dropCount: [1, 4], growDays: 5, seasons: ["spring"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "farmersdelight:onions", seed: "society:onion_seeds" },
    { item: "veggiesdelight:garlic", storageBlock: "veggiesdelight:garlic_crate", dropCount: 1, growDays: 5, seasons: ["spring"], yearTwo: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:garlic_crop", seed: "society:garlic_seeds" },
    { item: "vintagedelight:cucumber", storageBlock: "vintagedelight:cucumber_crate", dropCount: 10, growDays: 10, regrowDays: 3, seasons: ["spring"], yearTwo: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "vintagedelight:cucumber_crop", seed: "vintagedelight:cucumber_seeds" },
    { item: "farmersdelight:cabbage", storageBlock: "farmersdelight:cabbage_crate", dropCount: 1, growDays: 8, seasons: ["spring"], products: [], classifications: ["vegetable"], cropBlock: "farmersdelight:cabbages", seed: "farmersdelight:cabbage_seeds", },

    { item: "farmersdelight:tomato", storageBlock: "farmersdelight:tomato_crate", dropCount: [2, 3], growDays: 6, regrowDays: 3, seasons: ["spring", "summer"], products: ["preserves"], classifications: ["vegetable"], cropBlock: "farmersdelight:tomatoes", seed: "farmersdelight:tomato_seeds" },

    { item: "veggiesdelight:bellpepper", storageBlock: "veggiesdelight:bellpepper_crate", dropCount: 1, growDays: 7, regrowDays: 3, seasons: ["summer"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:bellpepper_crop", seed: "veggiesdelight:bellpepper_seeds" },
    { item: "vintagedelight:ghost_pepper", storageBlock: "vintagedelight:ghost_pepper_crate", dropCount: [1, 3], growDays: 7, regrowDays: 3, seasons: ["summer"], yearTwo: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "vintagedelight:ghost_pepper_crop", seed: "vintagedelight:ghost_pepper_seeds" },
    { item: "minecraft:carrot", storageBlock: "farmersdelight:carrot_crate", dropCount: [1, 2], growDays: 7, seasons: ["summer"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "minecraft:carrots", seed: "society:carrot_seeds" },
    { item: "veggiesdelight:zucchini", storageBlock: "veggiesdelight:zucchini_crate", dropCount: 1, growDays: 7, seasons: ["summer"], lootOnly: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:zucchini_crop", seed: "veggiesdelight:zucchini_seeds" },

    { item: "culturaldelights:corn_cob", storageBlock: "culturaldelights:corn_cob_crate", dropCount: 1, growDays: 12, regrowDays: 4, seasons: ["summer", "autumn"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "culturaldelights:corn" },

    { item: "minecraft:beetroot", storageBlock: "farmersdelight:beetroot_crate", dropCount: 1, growDays: 5, seasons: ["autumn"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "minecraft:beetroots", seed: "minecraft:beetroot_seeds" },
    { item: "veggiesdelight:sweet_potato", storageBlock: "veggiesdelight:sweet_potato_crate", dropCount: [2, 4], growDays: 12, seasons: ["autumn"], yearTwo: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:sweet_potato_crop", seed: "society:sweet_potato_seeds" },
    { item: "minecraft:pumpkin", brokenBlock: "farmersdelight:pumpkin_slice", dropCount: 1, growDays: 7, seasons: ["autumn"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "minecraft:pumpkin_stem", seed: "minecraft:pumpkin_seeds", },
    { item: "culturaldelights:eggplant", storageBlock: "culturaldelights:eggplant_crate", dropCount: 1, growDays: 7, regrowDays: 5, seasons: ["autumn"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "culturaldelights:eggplants", seed: "culturaldelights:eggplant_seeds" },
    { item: "veggiesdelight:broccoli", storageBlock: "veggiesdelight:broccoli_crate", dropCount: [1, 2], growDays: 5, seasons: ["autumn"], lootOnly: true, products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "veggiesdelight:broccoli_crop" },
    { item: "vintagedelight:peanut", storageBlock: "vintagedelight:peanut_crate", dropCount: [1, 3], growDays: 7, seasons: ["autumn"], yearTwo: true, products: ["preserves"], classifications: ["nut"], cropBlock: "vintagedelight:peanut_crop", seed: "society:peanut_seeds" },

    { item: "windswept:ginger_root", storageBlock: "windswept:ginger_root_crate", dropCount: 1, growDays: 7, seasons: ["winter"], products: ["preserves", "pickle"], classifications: ["vegetable"], cropBlock: "windswept:ginger", seed: "society:ginger_seeds" },

    // Fruit
    { item: "society:strawberry", storageBlock: "society:strawberry_crate", dropCount: [1, 2], growDays: 8, regrowDays: 4, seasons: ["spring"], products: ["preserves", "wine", "dried"], classifications: ["fruit", "berry"] },
    { item: "society:sparkpod", storageBlock: "society:sparkpod_crate", dropCount: 1, growDays: 8, seasons: ["spring"], customMult: 1.5, products: ["preserves", "wine", "dried"], classifications: ["fruit"], cropBlock: "society:sparkpod", seed: "society:sparkpod_seeds" },
    { item: "minecraft:sweet_berries", storageBlock: "berry_good:sweet_berry_basket", dropCount: [2, 3], growDays: 3, regrowDays: 1, seasons: ["spring"], reeseedable: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:sweet_berry_wine", classifications: ["fruit", "berry"], cropBlock: "minecraft:sweet_berry_bush", seed: "berry_good:sweet_berry_pips" },

    { item: "minecraft:melon", brokenBlock: "minecraft:melon_slice", dropCount: 1, growDays: 7, seasons: ["summer"], lootOnly: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:watermelon_juice", classifications: ["fruit"], cropBlock: "minecraft:melon_stem", seed: "minecraft:melon_seeds" },
    { item: "society:blueberry", storageBlock: "society:blueberry_crate", dropCount: [3, 4], growDays: 13, regrowDays: 10, seasons: ["summer"], products: ["preserves", "wine", "dried"], classifications: ["fruit"], cropBlock: "society:blueberry", seed: "society:blueberry_seeds" },

    { item: "society:cranberry", storageBlock: "society:cranberry_crate", dropCount: [2, 3], growDays: 7, regrowDays: 5, seasons: ["autumn"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:carignan", classifications: ["fruit", "berry", "forage_crop"], cropBlock: "society:cranberry", seed: "society:cranberry_seeds" },
    { item: "vintagedelight:gearo_berry", storageBlock: "vintagedelight:gearo_berry_bag", dropCount: [2, 3], growDays: 7, regrowDays: 5, seasons: ["autumn"], products: ["preserves", "wine", "dried"], classifications: ["fruit", "berry"], cropBlock: "vintagedelight:gearo_berry_bush" },

    { item: "windswept:wild_berries", storageBlock: "windswept:wild_berry_basket", dropCount: [2, 3], growDays: 7, regrowDays: 5, seasons: ["winter"], products: ["preserves", "wine", "dried"], classifications: ["fruit", "berry"], cropBlock: "windswept:wild_berry_bush", seed: "windswept:wild_berry_pips" },

    { item: "society:ancient_fruit", storageBlock: "society:ancient_fruit_crate", dropCount: 1, growDays: 30, regrowDays: 7, seasons: ["spring", "summer", "autumn"], customMult: 2, products: ["preserves", "wine", "dried"], classifications: ["fruit"], cropBlock: "society:ancient_fruit", seed: "society:ancient_fruit_seeds" },

    { item: "minecraft:cocoa_beans", storageBlock: "quark:cocoa_beans_sack", dropCount: 1, growDays: 7, seasons: ["summer"], products: [], classifications: ["fruit"] },
    { item: "kaleidoscope_tavern:grape", dropCount: 1, growDays: 7, regrowDays: 5, products: ["preserves", "wine", "dried"], seasons: ["autumn"], wine: "kaleidoscope_tavern:wine", classifications: ["fruit", "grape"] },
    { item: "kaleidoscope_tavern:green_grape", dropCount: 1, growDays: 7, regrowDays: 5, products: ["preserves", "wine", "dried"], seasons: ["autumn"], wine: "kaleidoscope_tavern:sauvignon_blanc_dry_white", classifications: ["fruit", "grape"] },
    { item: "kaleidoscope_tavern:gold_grape", dropCount: 1, growDays: 7, regrowDays: 5, products: ["preserves", "wine", "dried"], seasons: ["summer"], wine: "kaleidoscope_tavern:honey_wine", classifications: ["fruit", "grape"] },
    { item: "kaleidoscope_tavern:ice_grape", dropCount: 1, growDays: 7, regrowDays: 5, products: ["preserves", "wine", "dried"], seasons: ["winter"], wine: "kaleidoscope_tavern:sherry", classifications: ["fruit", "grape"] },

    // Tree fruit
    { customMult: 3.0, item: "minecraft:apple", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["autumn"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:brandy", classifications: ["fruit", "tree_crop"], budBlock: "orchard:apple_bud" },
    { customMult: 3.0, item: "orchard:cherry", dropCount: [1, 4], growDays: 7, regrowDays: 0, seasons: ["spring"], yearTwo: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:sakura_wine", classifications: ["fruit", "tree_crop"], budBlock: "orchard:cherry_bud" },
    { customMult: 3.0, item: "orchard:lemon", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["spring", "summer"], lootOnly: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:madame_shexiang", classifications: ["fruit", "tree_crop"], budBlock: "orchard:lemon_bud" },
    { customMult: 3.0, item: "orchard:orange", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["spring"], yearTwo: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:sunset_glow", classifications: ["fruit", "tree_crop"], budBlock: "orchard:orange_bud" },
    { customMult: 3.0, item: "orchard:peach", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["summer"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:luminous_bride", classifications: ["fruit", "tree_crop"], budBlock: "orchard:peach_bud" },
    { customMult: 3.0, item: "orchard:plum", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["autumn"], yearTwo: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:plum_wine", classifications: ["fruit", "tree_crop"], budBlock: "orchard:plum_bud" },
    { customMult: 3.0, item: "orchard:hazelnut", dropCount: [2, 3], growDays: 7, regrowDays: 0, seasons: ["autumn"], lootOnly: true, products: ["preserves"], classifications: ["nut", "tree_crop"], budBlock: "orchard:hazelnut_bud" },
    { customMult: 3.0, item: "orchard:pawpaw", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["autumn"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:ice_wine", classifications: ["fruit", "tree_crop"], budBlock: "orchard:pawpaw_bud" },
    { customMult: 3.0, item: "orchard:cinnamon", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["autumn", "winter"], products: [], classifications: ["industrial", "tree_crop"], budBlock: "orchard:_bud" },
    { customMult: 3.0, item: "orchard:mango", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["summer"], yearTwo: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:rum", classifications: ["fruit", "tree_crop"], budBlock: "orchard:mango_bud" },
    { customMult: 5.0, item: "orchard:starfruit", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["spring", "summer", "autumn", "winter"], yearTwo: true, products: ["preserves", "wine", "dried"], wine: "society:dewy_star", classifications: ["fruit", "tree_crop"], budBlock: "orchard:starfruit_bud" },
    { customMult: 3.0, item: "orchard:lychee", dropCount: [2, 3], growDays: 7, regrowDays: 0, seasons: ["spring"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:red_queen", classifications: ["fruit", "tree_crop"], budBlock: "orchard:lychee_bud" },
    { customMult: 3.0, item: "orchard:banana", dropCount: [2, 4], growDays: 7, regrowDays: 0, seasons: ["summer"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:champagne", classifications: ["fruit", "tree_crop"], budBlock: "orchard:banana_bud" },
    { customMult: 3.0, item: "orchard:dragon_fruit", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["winter"], yearTwo: true, lootOnly: true, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:mother_snow", classifications: ["fruit", "tree_crop"], budBlock: "orchard:dragon_fruit_bud" },
    { customMult: 3.0, item: "orchard:passion_fruit", dropCount: 1, growDays: 7, regrowDays: 0, seasons: ["spring"], products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:miners_star", classifications: ["fruit", "tree_crop"], budBlock: "orchard:passion_fruit_bud" },
    // Grain/Industrial

    { item: "minecraft:wheat", storageBlock: "minecraft:hay_block", dropCount: 1, growDays: 5, seasons: ["summer", "autumn"], products: ["wine"], wine: "kaleidoscope_tavern:whiskey", classifications: ["grain"], cropBlock: "minecraft:wheat", seed: "minecraft:wheat_seeds" },
    { item: "farmersdelight:rice", storageBlock: "farmersdelight:rice_bag", dropCount: 1, growDays: 6, regrowDays: 3, seasons: ["summer", "autumn"], reeseedable: true, products: [], classifications: ["grain"], cropBlock: "farmersdelight:rice", seed: "farmersdelight:rice" },
    { item: "supplementaries:flax", storageBlock: "supplementaries:flax_block", dropCount: 3, growDays: 8, regrowDays: 4, lootOnly: true, seasons: ["spring", "summer", "autumn"], reeseedable: true, products: [], classifications: ["industrial"], cropBlock: "supplementaries:flax", seeds: "supplementaries:flax_seeds" },
    { item: "society:hops", storageBlock: "", dropCount: 3, growDays: 10, regrowDays: 1, seasons: ["summer", "autumn"], reeseedable: true, products: ["wine"], classifications: ["industrial"], cropBlock: "society:hops", seeds: "society:hops_seeds" },
    { item: "society:tubabacco_leaf", storageBlock: "society:tubabacco_leaf_block", dropCount: 1, growDays: 15, regrowDays: 5, seasons: ["spring", "winter"], yearTwo: true, products: [], classifications: ["industrial"], cropBlock: "society:tubabacco_leaf", seed: "society:tubabacco_leaf_seeds" },
    { item: "herbalbrews:rooibos_leaf", storageBlock: "herbalbrews:rooibos_leaf_block", dropCount: 1, growDays: 6, regrowDays: 3, seasons: ["summer"], reeseedable: true, lootOnly: true, products: [], classifications: ["industrial"], cropBlock: "herbalbrews:rooibos_plant" },
    { item: "herbalbrews:coffee_beans", storageBlock: "herbalbrews:coffee_beans_sack", dropCount: 1, growDays: 6, regrowDays: 3, seasons: ["spring"], reeseedable: true, lootOnly: true, products: [], classifications: ["industrial"], cropBlock: "herbalbrews:coffee_plant" },
    { item: "herbalbrews:yerba_mate_leaf", storageBlock: "herbalbrews:yerba_mate_leaf_block", dropCount: 1, growDays: 6, regrowDays: 3, seasons: ["autumn"], reeseedable: true, lootOnly: true, products: [], classifications: ["industrial"], cropBlock: "herbalbrews:yerba_mate_plant" },
    { item: "herbalbrews:green_tea_leaf", storageBlock: "herbalbrews:green_tea_leaf_block", dropCount: 1, growDays: 6, seasons: ["spring", "summer", "autumn"], lootOnly: true, products: [], classifications: ["industrial"], cropBlock: "herbalbrews:tea_plant" },
]
global.FORAGE_CROPS = [
    { item: "society:salmonberry", value: 16, storageBlock: "society:_crate", products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:carignan", classifications: ["forage_crop", "fruit", "berry"], seed: "society:forage_seeds" },
    { item: "society:boysenberry", value: 12, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:carignan", classifications: ["forage_crop", "fruit", "berry"], seed: "society:forage_seeds"  },
    { item: "society:crystalberry", value: 20, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:carignan", classifications: ["forage_crop", "fruit", "berry"], seed: "society:forage_seeds"  },
    { item: "society:mossberry", value: 96, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:riesling_dry_white", classifications: ["forage_crop", "fruit", "berry"] },
    { item: "society:crabapple", value: 32, storageBlock: "society:_crate", products: [], classifications: ["forage_crop", "fruit"] },
    { item: "minecraft:glow_berries", value: 24, storageBlock: "berry_good:glow_berry_basket", products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:glowflower_brew", classifications: ["forage_crop", "fruit", "berry"], seed: "berry_good:glow_berry_pips" },
    { item: "minecraft:chorus_fruit", value: 16, products: ["preserves", "wine", "dried"], wine: "kaleidoscope_tavern:polaris_sweet_white", classifications: ["forage_crop", "fruit", "berry"] },
    { item: "atmospheric:yucca_fruit", value: 8, storageBlock: "atmospheric:yucca_bundle", products: ["preserves", "wine"], classifications: ["forage_crop", "fruit", "berry"] },
    { item: "atmospheric:currant", value: 8, products: ["preserves", "wine", "dried"], classifications: ["forage_crop", "fruit", "berry"] },
    { item: "atmospheric:aloe_leaves", value: 16, products: ["preserves"], classifications: ["forage_crop", "industrial"], seed: "atmospheric:aloe_kernels" },
    { item: "society:winter_root", value: 16, products: [], classifications: ["forage_crop", "vegetable"], seed: "society:forage_seeds"  },
    { item: "society:cave_carrot", value: 22, products: [], classifications: ["forage_crop", "vegetable"], seed: "society:forage_seeds"  },
    { item: "society:wild_onion", value: 16, products: [], classifications: ["forage_crop", "vegetable"], seed: "society:forage_seeds"  },
    { item: "society:leek", value: 24, products: [], classifications: ["forage_crop", "vegetable"], seed: "society:forage_seeds"  },
    { item: "society:juniper", value: 32, products: [], classifications: ["forage_crop", "seed"], seed: "society:forage_seeds"  },
    { item: "society:mint", value: 40, products: [], classifications: ["forage_crop", "herb"], seed: "society:forage_seeds"  },
    { item: "society:morel", value: 64, products: ["dried"], classifications: ["forage_crop", "mushroom"], seed: "society:forage_seeds"  },
    { item: "society:blowball", value: 16, products: [], classifications: ["forage_crop", "flower"], seed: "society:forage_seeds"  },
    { item: "society:snow_yam", value: 16, products: [], classifications: ["forage_crop", "vegetable"], seed: "society:forage_seeds"  },
    { item: "nomansland:pear", value: 16, products: [], classifications: ["forage_crop", "fruit", "tree_crop"] },
    { item: "crittersandcompanions:acorn", value: 1, products: [], classifications: ["forage_crop", "nut", "tree_crop"] },
    { item: "nomansland:walnuts", value: 5, products: [], classifications: ["forage_crop", "nut", "tree_crop"] },
    { item: "nomansland:pine_nuts", value: 4, products: [], classifications: ["forage_crop", "nut", "tree_crop"] },
    { item: "windswept:chestnuts", value: 2, storageBlock: 'windswept:chestnut_crate', products: [], classifications: ["forage_crop", "nut", "tree_crop"] },
    { item: "windswept:holly_berries", value: 3, storageBlock: 'windswept:holly_berry_basket', products: [], classifications: ["forage_crop", "tree_crop"] },
    { item: 'nomansland:duckweed', value: 4, products: [], classifications: ["forage_crop"] },
    { item: 'minecraft:kelp', value: 1, products: [], classifications: ["forage_crop"] },
]
global.MUSHROOMS = [
    { item: "minecraft:brown_mushroom", value: 8, classifications: ["forage_crop", "mushroom"] },
    { item: "minecraft:red_mushroom", value: 8, classifications: ["forage_crop", "mushroom"] },
    { item: "ribbits:toadstool", value: 20, classifications: ["forage_crop", "mushroom"] },
    { item: "nomansland:field_mushroom", value: 6, classifications: ["forage_crop", "mushroom"] },
    { item: "nomansland:shelf_mushroom", value: 32, classifications: ["forage_crop", "mushroom"] },
    { item: "minecraft:shelf_mushroom", value: 40, classifications: ["forage_crop", "mushroom"] },
    { item: "minecraft:crimson_fungus", value: 16, classifications: ["forage_crop", "mushroom"] },
    { item: "minecraft:warped_fungus", value: 16, classifications: ["forage_crop", "mushroom"] },
    { item: "darkerdepths:glowshroom", value: 24, classifications: ["forage_crop", "mushroom"] },
    { item: "species:alphacene_mushroom", value: 80, classifications: ["forage_crop", "mushroom"] },
    { item: "cluttered:blue_roundhead", value: 140, classifications: ["forage_crop", "mushroom"] },
    { item: "cluttered:fly_agaric", value: 140, classifications: ["forage_crop", "mushroom"] },
]
global.MISC_FOOD = [
    { item: "minecraft:sugar", value: 4 },
    { item: "meadow:alpine_salt", value: 4 }
]
global.EGGS = [
    // Eggs
    { item: "minecraft:egg", mayo: "society:mayonnaise", value: 8 },
    { item: "minecraft:brown_egg", mayo: "society:mayonnaise", value: 8 },
    { item: "minecraft:blue_egg", mayo: "society:mayonnaise", value: 8 },
    { item: "untitledduckmod:duck_egg", mayo: "society:duck_mayonnaise", value: 12 },
    { item: "untitledduckmod:goose_egg", mayo: "society:goose_mayonnaise", value: 16 },
    { item: "wildernature:turkey_egg", mayo: "society:turkey_mayonnaise", value: 32 },
    { item: "minecraft:turtle_egg", mayo: "society:turtle_mayonnaise", value: 64 },
    { item: "minecraft:sniffer_egg", mayo: "society:sniffer_mayonnaise", value: 192 },
    { item: "species:petrified_egg", mayo: "society:petrified_mayonnaise", value: 256 },
    { item: "society:large_egg", mayo: "society:large_mayonnaise", value: 32 },
    { item: "society:large_duck_egg", mayo: "society:large_duck_mayonnaise", value: 48 },
    { item: "society:large_goose_egg", mayo: "society:large_goose_mayonnaise", value: 64 },
    { item: "society:large_turkey_egg", mayo: "society:large_turkey_mayonnaise", value: 96 },
    { item: "species:birt_egg", mayo: "society:large_birt_mayonnaise", value: 12 },
    // { item: "species:wraptor_egg", mayo: "society:wraptor_mayonnaise", value: 40 },
    // { item: "species:springling_egg", value: 128 },
    { item: "society:penguin_egg", mayo: "society:penguin_mayonnaise", value: 128 },
    { item: "society:flamingo_egg", mayo: "society:flamingo_mayonnaise", value: 256 },
]
global.MILK = [
    { item: "society:sheep_milk", value: 8, cheese: "meadow:sheep_cheese_slice", lgMilk: "society:large_sheep_milk", lgCheese: "meadow:sheep_cheese_wheel" },
    { item: "society:milk", value: 16, cheese: "meadow:cheese_slice", lgMilk: "society:large_milk", lgCheese: "meadow:cheese_wheel" },
    { item: "society:grain_milk", value: 22, cheese: "meadow:grain_cheese_slice", lgMilk: "society:large_grain_milk", lgCheese: "meadow:grain_cheese_wheel" },
    { item: "society:buffalo_milk", value: 64, cheese: "meadow:buffalo_cheese_slice", lgMilk: "society:large_buffalo_milk", lgCheese: "meadow:cheese_wheel" },
    { item: "society:goat_milk", value: 96, cheese: "meadow:goat_cheese_slice", lgMilk: "society:large_goat_milk", lgCheese: "meadow:goat_cheese_wheel" },
    { item: "society:warped_milk", value: 96, cheese: "meadow:warped_cheese_slice", lgMilk: "society:large_warped_milk", lgCheese: "meadow:cheese_wheel" },
    { item: "society:amethyst_milk", value: 80, cheese: "meadow:amethyst_cheese_slice", lgMilk: "society:large_amethyst_milk", lgCheese: "meadow:amethyst_cheese_wheel" }
]
global.MEAT = [
    { item: "minecraft:beef", value: 16 },
    // { item: "farmersdelight:minced_beef", value: 16 }, // Handled in RegistryGenerator
    { item: "minecraft:porkchop", value: 32 },
    { item: "farmersdelight:bacon", value: 32 },
    { item: "snowpig:frozen_porkchop", value: 64 },
    { item: "minecraft:mutton", value: 16 },
    { item: "farmersdelight:mutton_chops", value: 16 },
    { item: "minecraft:chicken", value: 8 },
    { item: "farmersdelight:chicken_cuts", value: 8 },
    { item: "untitledduckmod:raw_duck", value: 16 },
    { item: "quark:crab_leg", value: 24 },
    { item: "quark:crab_shell", value: 40 },
    { item: "meadow:raw_buffalo_meat", value: 32 },
    { item: "farmersdelight:ham", value: 64 },
    { item: "minecraft:rabbit", value: 64 },
    { item: "untitledduckmod:raw_goose", value: 16 },
    { item: "wildernature:turkey_meat", value: 32 },
    { item: "windswept:goat", value: 40 },
    { item: "atmospheric:carmine_husk", value: 10 },
    { item: 'culturaldelights:raw_calamari', value: 40 },
    { item: "nomansland:frog_leg", value: 120 },
    { item: "wildernature:cassowary_meat", value: 90 },
    { item: "wildernature:venison", value: 48 },
    { item: "wildernature:bison_meat", value: 64 },
    { item: "wildernature:pelican_meat", value: 32 },
    { item: "snowpig:frozen_ham", value: 128 },
    { item: "buzzier_bees:glazed_porkchop", value: 144 },
]
global.MISC_ANIMAL_PRODUCTS = [
    { item: "minecraft:honey_bottle", value: 8 },
    { item: "minecraft:honey_block", value: 24 },
    { item: "minecraft:honeycomb", value: 4 },
    { item: "minecraft:honeycomb_block", value: 16 },
    { item: "golemoverhaul:honey_blob", value: 72 },
    { item: "buzzier_bees:bee_bottle", value: 16 },
    { item: "etcetera:cotton_flower", value: 24 },
    { item: "society:butterfly_amber", value: 64 },
    { item: "society:moth_pollen", value: 128 },
    { item: "society:caterpillar_eggs", value: 132 },
    { item: "minecraft:leather", value: 8 },
    { item: "quark:bonded_leather", value: 72 },
    { item: "minecraft:rabbit_hide", value: 12 },
    { item: "quark:bonded_rabbit_hide", value: 108 },
    { item: "minecraft:rabbit_foot", value: 1024 },
    { item: "society:truffle", value: 512 },
    { item: "species:ichor_bottle", value: 256 },
    { item: "society:fine_wool", value: 256 },
    { item: "minecraft:feather", value: 16 },
    { item: "untitledduckmod:duck_feather", value: 64 },
    { item: "untitledduckmod:goose_foot", value: 96 },
    { item: "snuffles:snuffle_fluff", value: 16 },
    { item: "snuffles:frosty_fluff", value: 64 }
]
global.MISC_FORAGING = [
    { item: "society:sap", value: 4 },
    { item: "etcetera:rubber", value: 8 },
    { item: "etcetera:rubber_block", value: 72 },
    { item: "nomansland:seashells", value: 12 },
    { item: "society:hardwood", value: 32 },
    { item: "twigs:opaline_seashell", value: 16 },
    { item: "twigs:roseate_seashell", value: 20 },
    { item: "twigs:bronzed_seashell", value: 32 },
    { item: "twigs:tangerine_seashell", value: 24 },
    { item: "society:butterfly_amber", value: 64 },
    { item: "society:caterpillar_eggs", value: 132 },
    { item: "society:moth_pollen", value: 128 },
    { item: "crittersandcompanions:silk", value: 128 },
    { item: "crittersandcompanions:dragonfly_wing", value: 2200 },
]
global.MISC_ARTISAN = [
    { item: "society:battery", value: 400 },
    { item: "society:canvas", value: 80 },
    { item: "society:merino_wool", value: 4096 },
    { item: "society:oak_resin", value: 128 },
    { item: "society:pine_tar", value: 128 },
    { item: "society:maple_syrup", value: 192 },
    { item: "society:mystic_syrup", value: 1000 },
    { item: "society:truffle_oil", value: 1536 },
    { item: "society:oil", value: 112 },
    { item: "society:flax_oil", value: 248 },
    { item: "society:coconut_oil", value: 64 },
];

/**
 *  Logs
 * 
 * Used for: Selling base and stripped variants, as well as tagging
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {number} no_stripped - Log doesn"t have a stripped variant
 * @property {boolean} value - Sell value
 * 
 */
global.LOGS = [
    { item: "minecraft:oak_log", value: 2 },
    { item: "minecraft:spruce_log", value: 2 },
    { item: "minecraft:birch_log", value: 2 },
    { item: "minecraft:jungle_log", value: 2 },
    { item: "minecraft:dark_oak_log", value: 2 },
    { item: "quark:blossom_log", value: 2 },
    { item: "meadow:pine_log", value: 3 },
    { item: "atmospheric:aspen_log", value: 3 },
    { item: "atmospheric:watchful_aspen_log", value: 6 },
    { item: "atmospheric:crustose_log", value: 4 },
    { item: "atmospheric:kousa_log", value: 3 },
    { item: "atmospheric:laurel_log", value: 3 },
    { item: "atmospheric:yucca_log", value: 3 },
    { item: "atmospheric:morado_log", value: 3 },
    { item: "atmospheric:rosewood_log", value: 3 },
    { item: "atmospheric:grimwood_log", value: 7 },
    // { item: "botania:dreamwood_log", value: 32 },
    // { item: "botania:livingwood_log", value: 16 },
    { item: "minecraft:acacia_log", value: 3 },
    { item: "minecraft:mangrove_log", value: 4 },
    { item: "minecraft:cherry_log", value: 4 },
    { item: "quark:azalea_log", value: 4 },
    { item: "quark:ancient_log", value: 8 },
    { item: "minecraft:warped_stem", value: 16 },
    { item: "minecraft:crimson_stem", value: 16 },
    { item: "vintagedelight:magic_vine", value: 32 },
    { item: "minecraft:pale_oak_log", value: 8 },
    { item: "windswept:holly_log", value: 3 },
    { item: "windswept:chestnut_log", value: 3 },
    { item: "windswept:pine_log", value: 3 },
    { item: "meadow:alpine_birch_log", no_stripped: true, value: 4 },
    { item: "nomansland:pine_log", value: 3 },
    { item: "nomansland:maple_log", value: 3 },
    { item: "nomansland:walnut_log", value: 3 },
    { item: "nomansland:willow_log", value: 3 },
    { item: "cluttered:willow_log", value: 100 },
    { item: "cluttered:poplar_log", value: 8 },
    { item: "cluttered:flowering_poplar_log", value: 12 },
    { item: "cluttered:crabapple_log", value: 8 },
    { item: "cluttered:flowering_crabapple_log", value: 12 },
    { item: "cluttered:sycamore_log", value: 8 },
    { item: "cluttered:fluorescent_maple_log", value: 10 },
]

/**
 *   Minerals
 * 
 *  Used for: Item generation, tagging
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {"base" | "frozen" | "magma" } geodeType - What type of geode it came from. All will be added to omni geode
 * @property {boolean} disableItemGeneration - Does what it says. Mainly for mineral blocks
 * @property {number} value - Sell value
 * 
 */
global.MINERALS = [
    // Base
    { item: "society:allanite", geodeType: "base", value: 128 },
    { item: "society:calcite_gem", geodeType: "base", value: 64 },
    { item: "society:celestine", geodeType: "base", value: 112 },
    { item: "society:earth_crystal", disableItemGeneration: true, geodeType: "base", value: 48 },
    { item: "society:granite_slate", geodeType: "base", value: 256 },
    { item: "society:jagoite", geodeType: "base", value: 272 },
    { item: "society:jamborite", geodeType: "base", value: 128 },
    { item: "society:limestone_pebble", geodeType: "base", value: 15 },
    { item: "society:malachite", geodeType: "base", value: 256 },
    { item: "society:mudstone", geodeType: "base", value: 24 },
    { item: "society:nekoite", geodeType: "base", value: 80 },
    { item: "society:orpiment", geodeType: "base", value: 80 },
    { item: "society:petrified_slime", geodeType: "base", value: 128 },
    { item: "society:sandstone_slate", geodeType: "base", value: 64 },
    { item: "society:slate", geodeType: "base", value: 80 },
    { item: "society:thunder_egg", geodeType: "base", value: 256 },
    // Frozen
    { item: "society:aerinite", geodeType: "frozen", value: 128 },
    { item: "society:esperite", geodeType: "frozen", value: 96 },
    { item: "society:fairy_stone", geodeType: "frozen", value: 256 },
    { item: "society:fluorapatite", geodeType: "frozen", value: 200 },
    { item: "society:geminite", geodeType: "frozen", value: 120 },
    { item: "society:ghost_crystal", geodeType: "frozen", value: 200 },
    { item: "society:hematite", geodeType: "frozen", value: 120 },
    { item: "society:kyanite", geodeType: "frozen", value: 256 },
    { item: "society:lunarite", geodeType: "frozen", value: 200 },
    { item: "society:marble", geodeType: "frozen", value: 112 },
    { item: "society:ocean_stone", geodeType: "frozen", value: 224 },
    { item: "society:opal", geodeType: "frozen", value: 120 },
    { item: "society:pyrite", geodeType: "frozen", value: 128 },
    { item: "society:soapstone", geodeType: "frozen", value: 128 },
    { item: "society:frozen_tear", geodeType: "frozen", value: 64 },
    // Magma
    { item: "society:baryte", geodeType: "magma", value: 48 },
    { item: "society:basalt_shard", geodeType: "magma", value: 176 },
    { item: "society:bixbyite", geodeType: "magma", value: 304 },
    { item: "society:dolomite", geodeType: "magma", value: 304 },
    { item: "society:fire_opal", geodeType: "magma", value: 352 },
    { item: "society:fire_quartz", geodeType: "magma", disableItemGeneration: true, value: 96 },
    { item: "society:helvite", geodeType: "magma", value: 512 },
    { item: "society:jasper", geodeType: "magma", value: 144 },
    { item: "society:lemon_stone", geodeType: "magma", value: 192 },
    { item: "society:neptunite", geodeType: "magma", value: 400 },
    { item: "society:pure_obsidian", geodeType: "magma", value: 192 },
    { item: "society:star_shards", geodeType: "magma", value: 512 },
    { item: "society:tigerseye", geodeType: "magma", value: 272 },
]
global.MISC_GEOLOGIST = [
    { item: "society:geode", value: 16 },
    { item: "society:frozen_geode", value: 32 },
    { item: "society:magma_geode", value: 48 },
    { item: "society:omni_geode", value: 128 },
    { item: "quark:diamond_heart", value: 752 },
    { item: "quark:red_corundum", value: 32 },
    { item: "quark:red_corundum_cluster", value: 16 },
    { item: "quark:orange_corundum", value: 32 },
    { item: "quark:orange_corundum_cluster", value: 16 },
    { item: "quark:yellow_corundum", value: 32 },
    { item: "quark:yellow_corundum_cluster", value: 16 },
    { item: "quark:green_corundum", value: 32 },
    { item: "quark:green_corundum_cluster", value: 16 },
    { item: "quark:blue_corundum", value: 32 },
    { item: "quark:blue_corundum_cluster", value: 16 },
    { item: "quark:indigo_corundum", value: 32 },
    { item: "quark:indigo_corundum_cluster", value: 16 },
    { item: "quark:violet_corundum", value: 32 },
    { item: "quark:violet_corundum_cluster", value: 16 },
    { item: "quark:white_corundum", value: 32 },
    { item: "quark:white_corundum_cluster", value: 16 },
    { item: "quark:black_corundum", value: 32 },
    { item: "quark:black_corundum_cluster", value: 16 },
    { item: "minecraft:golden_apple", value: 128 },
];


/**
 *   Gems
 * 
 * Used for: Pristine item generation, tagging
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {string} storageBlock - Storage block ID. Assumes 9x of the ingredient used for crafting
 * @property {string} storageBlockMult - Override for storageBlock
 * @property {boolean} generateItem - If an item should be generated based on id
 * @property {number} value - Sell value
 * 
 */
global.GEMS = [
    { item: "minecraft:diamond", storageBlock: "minecraft:diamond_block", value: 256 },
    { item: "minecraft:lapis_lazuli", storageBlock: "minecraft:lapis_block", value: 6 },
    { item: "minecraft:emerald", storageBlock: "minecraft:emerald_block", value: 32 },
    { item: "minecraft:amethyst_shard", storageBlock: "minecraft:amethyst_block", storageBlockMult: 4, value: 6 },
    { item: "minecraft:quartz", storageBlock: "minecraft:quartz_block", storageBlockMult: 4, value: 8 },
    { item: "minecraft:prismarine_crystals", value: 20 },
    { item: "society:aquamarine", generateItem: true, value: 184 },
    { item: "society:ruby", generateItem: true, value: 256 },
    { item: "society:amethyst_chunk", generateItem: true, value: 112 },
    { item: "society:topaz", generateItem: true, value: 192 },
    { item: "society:jade", generateItem: true, value: 512 },
    { item: "society:spinel", generateItem: true, value: 1024 },
    { item: "society:prismatic_shard", storageBlock: "society:prismatic_shard_block", generateItem: true, value: 2048 },
]
/**
 *   Metals
 * 
 *  Used for: 
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {string} storageBlock - Raw/storage block
 * @property {string} ingot - Ingot
 * @property {string} ingotBlock - Smeleted ingot block
 * @property {number} value - Base Sell value
 * 
 */
global.METALS = [
    { item: "minecraft:raw_copper", value: 4, storageBlock: "minecraft:raw_copper_block", ingot: "minecraft:copper_ingot", ingotBlock: "minecraft:copper_block" },
    { item: "minecraft:raw_iron", value: 8, storageBlock: "minecraft:raw_iron_block", ingot: "minecraft:iron_ingot", ingotBlock: "minecraft:iron_block" },
    { item: "minecraft:coal", value: 6, storageBlock: "minecraft:coal_block" },
    { item: "minecraft:raw_gold", value: 16, storageBlock: "minecraft:raw_gold_block", ingot: "minecraft:gold_ingot", ingotBlock: "minecraft:gold_block" },
    { item: "create:raw_zinc", value: 10, storageBlock: "create:raw_zinc_block", ingot: "create:zinc_ingot", ingotBlock: "create:zinc_block" },
    { item: "minecraft:redstone", value: 12, storageBlock: "minecraft:redstone_block" },
    { item: "minecraft:quartz", value: 8 },
    { item: "minecraft:quartz_block", value: 32 },
    { item: "oreganized:raw_lead", value: 48, storageBlock: "oreganized:raw_lead_block", ingot: "oreganized:lead_ingot", ingotBlock: "oreganized:lead_block" },
    { item: "society:sparkstone", value: 16 },
    { item: "oreganized:raw_silver", value: 64, storageBlock: "oreganized:raw_silver_block", ingot: "oreganized:silver_ingot", ingotBlock: "oreganized:silver_block" },
    { item: "minecraft:netherite_scrap", value: 1024 },
    { item: "plentifulponds:oceanite", value: 284 },
    { item: "plentifulponds:oceanite_cluster", value: 2556 },
]
/**
 *   Artifacts
 * 
 *  Used for: Item generation
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {number} value - Sell value
 * 
 */
global.ARTIFACTS = [
    { item: "society:froggy_helm", value: 256 },
    { item: "society:ribbit_drum", value: 96 },
    { item: "society:ribbit_gadget", value: 192 },
    { item: "society:legendary_ink", value: 144 },
    { item: "society:holy_symbol", value: 160 },
    { item: "society:ember_crystal_cluster", value: 176 },
    { item: "society:living_flesh", value: 192 },
    { item: "society:source_gem", value: 208 },
    { item: "society:glitched_vhs", value: 256 },
    { item: "society:spider_silk", value: 320 },
    { item: "society:green_tea_honeycomb", value: 329 },
    { item: "society:toy_train", value: 430 },
    { item: "society:aquamagical_dust", value: 512 },
    { item: "society:wheel_of_adaptation", value: 576 },
    { item: "society:ancient_builders_tool", value: 612 },
    { item: "society:perfect_cherry", value: 777 },
    { item: "society:mini_oni_eye", value: 704 },
    { item: "society:production_science_pack", value: 1024 },
    { item: "society:steamy_gadget", value: 649 },
    { item: "society:giant_bandolier_belt", value: 892 },
    { item: "society:amulet_of_light", value: 1282 },
    { item: "society:beemonican_seal", value: 2560 },
    { item: "society:princess_hairbrush", value: 3584 },
    { item: "society:heart_of_neptunium", value: 4096 },
    { item: "society:token_of_unity", value: 3 },
    { item: "society:red_wrench", value: 233 },
];

global.BUGS = [
    { item: "minecraft:bee", value: 32 },
    { item: "minecraft:cave_spider", value: 24 },
    { item: "minecraft:endermite", value: 418 },
    { item: "minecraft:silverfish", value: 32 },
    { item: "minecraft:spider", value: 16 },
    { item: "wildernature:termite", value: 10 },
    { item: "crittersandcompanions:dragonfly", value: 80 },
    { item: "crittersandcompanions:jumping_spider", value: 4096 },
    { item: "crittersandcompanions:ladybug", value: 22 },
    { item: "crittersandcompanions:leaf_insect", value: 64 },
    { item: "crittersandcompanions:roly_poly", value: 45 },
    { item: "crittersandcompanions:snail", value: 256 },
    { item: "crittersandcompanions:stag_beetle", value: 200 },
    { item: "crittersandcompanions:stick_bug", value: 120 },
    { item: "crittersandcompanions:weevil", value: 64 },
];

global.LONGWINGS = [
    { variant: "monarch", rarity: 12, size: "normal", type: "butterfly" },
    { variant: "giant_swallowtail", rarity: 7, size: "larger", type: "butterfly" },
    { variant: "glasswing", rarity: 4, size: "normal", type: "butterfly" },
    { variant: "blue_morpho", rarity: 4, size: "larger", type: "butterfly" },
    { variant: "cabbage_white", rarity: 9, size: "small", type: "butterfly" },
    { variant: "common_blue", rarity: 8, size: "small", type: "butterfly" },
    { variant: "orange_tip", rarity: 8, size: "small", type: "butterfly" },
    { variant: "sleepy_orange", rarity: 7, size: "small", type: "butterfly" },
    { variant: "zebra", rarity: 12, size: "normal", type: "butterfly" },
    { variant: "julia", rarity: 10, size: "normal", type: "butterfly" },
    // { variant: "giant_owl", rarity: 8, size: "normal", type: "butterfly" },
    { variant: "queen", rarity: 8, size: "normal", type: "butterfly" },
    { variant: "swallowtail", rarity: 7, size: "normal", type: "butterfly" },
    { variant: "common_leopard", rarity: 7, size: "normal", type: "butterfly" },
    { variant: "postman", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "shoemaker", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "malabar_banded_peacock", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "ruddy_daggerwing", rarity: 5, size: "small", type: "butterfly" },
    { variant: "king_crow", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "hebes_pink_forester", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "red_spotted_purple", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "malachite", rarity: 7, size: "normal", type: "butterfly" },
    { variant: "giant_glasswing", rarity: 4, size: "larger", type: "butterfly" },
    { variant: "tailed_jay", rarity: 4, size: "normal", type: "butterfly" },
    { variant: "comma", rarity: 8, size: "small", type: "butterfly" },
    { variant: "sara_longwing", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "statira", rarity: 9, size: "normal", type: "butterfly" },
    { variant: "rajah_brookes_birdwing", rarity: 4, size: "larger", type: "butterfly" },
    { variant: "purple_king_shoemaker", rarity: 4, size: "normal", type: "butterfly" },
    { variant: "dark_blue_tiger", rarity: 3, size: "normal", type: "butterfly" },
    { variant: "archduke", rarity: 5, size: "small", type: "butterfly" },
    { variant: "long_tailed_skipper", rarity: 7, size: "small", type: "butterfly" },
    { variant: "white_peacock", rarity: 8, size: "small", type: "butterfly" },
    { variant: "dart_skipper", rarity: 9, size: "small", type: "butterfly" },
    { variant: "plum_judy", rarity: 7, size: "small", type: "butterfly" },
    { variant: "plain_blue_crow", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "common_birdwing", rarity: 5, size: "larger", type: "butterfly" },
    { variant: "zebra_swallowtail", rarity: 4, size: "normal", type: "butterfly" },
    { variant: "sulphur", rarity: 6, size: "normal", type: "butterfly" },
    { variant: "painted_lady", rarity: 12, size: "small", type: "butterfly" },
    { variant: "small_copper", rarity: 7, size: "small", type: "butterfly" },
    { variant: "malay_lacewing", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "olivewing", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "novice", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "peacock", rarity: 7, size: "small", type: "butterfly" },
    { variant: "pearl_bordered_fritillary", rarity: 7, size: "small", type: "butterfly" },
    { variant: "gold_banded_forester", rarity: 4, size: "larger", type: "butterfly" },
    { variant: "atala", rarity: 7, size: "small", type: "butterfly" },
    { variant: "pink_spotted_cattleheart", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "queen_alexandra_birdwing", rarity: 2, size: "larger", type: "butterfly" },
    { variant: "marble", rarity: 7, size: "small", type: "butterfly" },
    { variant: "monk_skipper", rarity: 7, size: "small", type: "butterfly" },
    { variant: "large_tree_nymph", rarity: 4, size: "normal", type: "butterfly" },
    { variant: "brimstone", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "black_swallowtail", rarity: 7, size: "normal", type: "butterfly" },
    { variant: "ludlows_bhutan_swallowtail", rarity: 3, size: "larger", type: "butterfly" },
    { variant: "great_purple_emperor", rarity: 5, size: "normal", type: "butterfly" },
    { variant: "blue_pansy", rarity: 7, size: "normal", type: "butterfly" },
    // { variant: "green_hairstreak", rarity: 7, size: "small", type: "butterfly" },
    { variant: "mourning_cloak", rarity: 5, size: "small", type: "butterfly" },
    { variant: "tropical_leafwing", rarity: 3, size: "normal", type: "butterfly" },
    // { variant: "yellow_spotted_skipper", rarity: 4, size: "small", type: "butterfly" },
    // { variant: "mangrove_skipper", rarity: 4, size: "small", type: "butterfly" },
    { variant: "small_white_wave", rarity: 15, size: "small", type: "moth" },
    { variant: "salt_marsh", rarity: 10, size: "normal", type: "moth" },
    { variant: "tiger", rarity: 8, size: "normal", type: "moth" },
    { variant: "rosy_maple", rarity: 6, size: "small", type: "moth" },
    // { variant: "apamea", rarity: 15, size: "normal", type: "moth" }, 
    { variant: "scarlet_bodied_wasp", rarity: 5, size: "normal", type: "moth" },
    { variant: "luna", rarity: 4, size: "normal", type: "moth" },
    { variant: "atlas", rarity: 1, size: "larger", type: "moth" },
    { variant: "madagascan_sunset", rarity: 2, size: "larger", type: "moth" },
    { variant: "cecropia", rarity: 4, size: "larger", type: "moth" },
    { variant: "false_tiger", rarity: 10, size: "normal", type: "moth" },
    { variant: "hummingbird_clearwing", rarity: 7, size: "small", type: "moth" },
    { variant: "japanese_silk", rarity: 5, size: "normal", type: "moth" },
    { variant: "marbled_emperor", rarity: 4, size: "normal", type: "moth" },
    { variant: "imperial", rarity: 4, size: "normal", type: "moth" },
    { variant: "oak_beauty", rarity: 9, size: "small", type: "moth" },
    { variant: "dark_bordered_beauty", rarity: 5, size: "small", type: "moth" },
    { variant: "silk", rarity: 6, size: "normal", type: "moth" },
    // { variant: "mother_of_pearl", rarity: 5, size: "small", type: "moth" },
    { variant: "july_belle", rarity: 7, size: "small", type: "moth" },
    { variant: "omiza", rarity: 3, size: "normal", type: "moth" },
    { variant: "chickweed", rarity: 8, size: "small", type: "moth" },
    // { variant: "feathered_thorn", rarity: 5, size: "normal", type: "moth" },
    { variant: "owl", rarity: 3, size: "larger", type: "moth" },
    // { variant: "brown_scoopwing", rarity: 4, size: "small", type: "moth" },
    { variant: "small_emerald", rarity: 5, size: "small", type: "moth" },
    // { variant: "red_carpet", rarity: 6, size: "small", type: "moth" },
    // { variant: "arched_hooktip", rarity: 6, size: "normal", type: "moth" },
    // { variant: "small_emperor", rarity: 5, size: "small", type: "moth" },
    { variant: "comet", rarity: 6, size: "larger", type: "moth" }
];
/**
 *   Fish
 * 
 *  Used for: Item generation
 * 
 * Valid Properties:
 * @property {string} item - Item ID
 * @property {number} value - Sell value
 * 
 */
global.FISH = [
    { item: "starcatcher:bluegigi", value: 16 },
    { item: "starcatcher:blue_herring", value: 20 },
    { item: "starcatcher:driftfin", value: 20 },
    { item: "unusualfishmod:raw_sneep_snorp", value: 22 },
    { item: "starcatcher:dusktail_snapper", value: 24 },
    { item: "starcatcher:silverveil_perch", value: 32 },
    { item: "starcatcher:agave_bream", value: 40 },
    { item: "starcatcher:hollowbelly_darter", value: 48 },
    { item: "starcatcher:petal_bass", value: 40 },
    { item: "minecraft:cod", value: 45 },
    { item: "unusualfishmod:raw_picklefish", value: 48 },
    { item: "minecraft:salmon", value: 50 },
    { item: "unusualfishmod:raw_beaked_herring", value: 52 },
    { item: "starcatcher:crystalback_boreal", value: 56 },
    { item: "starcatcher:rose_siamese_fish", value: 64 },
    { item: "starcatcher:pink_koi", value: 64 },
    { item: "minecraft:tropical_fish", value: 72 },
    { item: "starcatcher:redscaled_tuna", value: 80 },
    { item: "starcatcher:downfall_bream", value: 88 },
    { item: "minecraft:pufferfish", value: 92 },
    { item: "starcatcher:carpenjoe", value: 40 },
    { item: "unusualfishmod:raw_forkfish", value: 96 },
    { item: "unusualfishmod:raw_frosty_fin", value: 96 },
    { item: "culturaldelights:squid", value: 100 },
    { item: "starcatcher:dripfin", value: 112 },
    { item: "unusualfishmod:raw_sailor_barb", value: 112 },
    { item: "starcatcher:frostgill_chub", value: 120 },
    { item: "starcatcher:deepjaw_herring", value: 128 },
    { item: "unusualfishmod:raw_aero_mono", value: 128 },
    { item: "starcatcher:mossfin", value: 136 },
    { item: "starcatcher:shadowfin", value: 136 },
    { item: "starcatcher:sludge_catfish", value: 144 },
    { item: "unusualfishmod:raw_bark_angelfish", value: 144 },
    { item: "unusualfishmod:raw_drooping_gourami", value: 176 },
    { item: "unusualfishmod:raw_demon_herring", value: 192 },
    { item: "starcatcher:bigeye_tuna", value: 192 },
    { item: "unusualfishmod:raw_triple_twirl_pleco", value: 208 },
    { item: "starcatcher:ironjaw_herring", value: 208 },
    { item: "starcatcher:lush_pike", value: 224 },
    { item: "unusualfishmod:raw_blind_sailfin", value: 224 },
    { item: "starcatcher:garnet_mackerel", value: 232 },
    { item: "starcatcher:sporefish", value: 264 },
    { item: "starcatcher:shroomfish", value: 264 },
    { item: "unusualfishmod:raw_amber_goby", value: 288 },
    { item: "starcatcher:mirage_carp", value: 288 },
    { item: "unusualfishmod:raw_copperflame_anthias", value: 320 },
    { item: "unusualfishmod:raw_circus_fish", value: 320 },
    { item: "crittersandcompanions:koi_fish", value: 340 },
    { item: "unusualfishmod:raw_hatchetfish", value: 352 },
    { item: "unusualfishmod:raw_spindlefish", value: 368 },
    { item: "starcatcher:rainfin", value: 112 },
    // { item: "society:neptuna", value: 384 },
    { item: "starcatcher:sandtail", value: 400 },
    { item: "unusualfishmod:raw_eyelash", value: 480 },
    { item: "unusualfishmod:raw_duality_damselfish", value: 448 },
    { item: "starcatcher:cryospine", value: 80 },
    { item: "starcatcher:frostjaw_trout", value: 64 },
    { item: "starcatcher:blue_crystal_fin", value: 300 },
    { item: "starcatcher:frostbit_jelly", value: 220 },
    { item: "starcatcher:crystalback_sturgeon", value: 40 },
    { item: "starcatcher:blue_ice_pike", value: 130 },
    // Overworld Lava
    { item: "starcatcher:pyrotrout", value: 128 },
    { item: "starcatcher:scalding_pike", value: 224 },
    { item: "starcatcher:embergill", value: 312 },
    { item: "starcatcher:obidontiee", value: 412 },
    { item: "starcatcher:scorched_bloodsucker", value: 512 },
    // Overworld Underground
    { item: "starcatcher:stonefish", value: 160 },
    { item: "starcatcher:the_quarrish", value: 172 },
    { item: "culturaldelights:glow_squid", value: 190 },
    { item: "starcatcher:deepslatefish", value: 200 },
    { item: "starcatcher:fossilized_angelfish", value: 256 },
    { item: "starcatcher:geode_eel", value: 324 },
    // Skull Cavern
    { item: "starcatcher:pale_carp", value: 40 },
    // NYI
    { item: "starcatcher:magma_fish", value: 408 },
    { item: "starcatcher:glowstone_pufferfish", value: 264 },
    { item: "starcatcher:glowstone_seeker", value: 620 },
    { item: "starcatcher:black_eel", value: 666 },
    { item: "starcatcher:willish", value: 408 },
    // Legendary
    { item: "starcatcher:gold_fan", value: 512 },
    { item: "starcatcher:suneater", value: 448 },
    { item: "starcatcher:lightning_bass", value: 112 },
];

global.FLOWERS = [
    { item: "minecraft:dandelion", value: 1 },
    { item: "minecraft:poppy", value: 1 },
    { item: "windswept:lavender", value: 2 },
    { item: "minecraft:allium", value: 3 },
    { item: "minecraft:azure_bluet", value: 3 },
    { item: "minecraft:oxeye_daisy", value: 3 },
    { item: "minecraft:cornflower", value: 3 },
    { item: "nomansland:pickleweed", value: 3 },
    { item: "minecraft:white_tulip", value: 4 },
    { item: "atmospheric:yellow_blossoms", value: 4 },
    { item: "twigs:azalea_flowers", value: 4 },
    { item: "windswept:moss_campion", value: 4 },
    { item: "nomansland:ground_ivy", value: 4 },
    { item: "minecraft:red_tulip", value: 6 },
    { item: "minecraft:orange_tulip", value: 6 },
    { item: "minecraft:pink_tulip", value: 6 },
    { item: "minecraft:blue_orchid", value: 6 },
    { item: "minecraft:lily_of_the_valley", value: 6 },
    { item: "meadow:alpine_poppy", value: 7 },
    { item: "veggiesdelight:mature_dandelion", value: 8 },
    { item: "nomansland:white_flowerbed", value: 2 },
    { item: "minecraft:wildflowers", value: 2 },
    { item: "minecraft:pink_petals", value: 3 },
    { item: "meadow:delphinium", value: 8 },
    { item: "meadow:fire_lily", value: 10 },
    { item: "windswept:desert_lily", value: 10 },
    { item: "windswept:verbena", value: 16 },
    { item: "minecraft:sunflower", value: 12 },
    { item: "minecraft:lilac", value: 12 },
    { item: "minecraft:rose_bush", value: 12 },
    { item: "minecraft:peony", value: 12 },
    { item: "meadow:small_fir", value: 14 },
    { item: "nomansland:violet_flowerbed", value: 12 },
    { item: "nomansland:blue_flowerbed", value: 12 },
    { item: "nomansland:yellow_flowerbed", value: 12 },
    { item: "nomansland:red_flowerbed", value: 12 },
    { item: "nomansland:yellow_lupine", value: 16 },
    { item: "nomansland:pink_lupine", value: 16 },
    { item: "nomansland:blue_lupine", value: 16 },
    { item: "nomansland:red_lupine", value: 16 },
    { item: "windswept:bluebells", value: 16 },
    { item: "windswept:white_rose", value: 16 },
    { item: "windswept:white_rose_bush", value: 20 },
    { item: "atmospheric:gilia", value: 20 },
    { item: "windswept:larkspur", value: 20 },
    { item: "windswept:blue_rose", value: 18 },
    { item: "windswept:blue_rose_bush", value: 22 },
    { item: "windswept:red_rose", value: 18 },
    { item: "windswept:red_rose_bush", value: 22 },
    { item: "windswept:yellow_rose", value: 18 },
    { item: "windswept:yellow_rose_bush", value: 22 },
    { item: "nomansland:clover_patch", value: 21 },
    { item: "buzzier_bees:white_clover", value: 24 },
    { item: "buzzier_bees:pink_clover", value: 24 },
    { item: "nomansland:thistle", value: 24 },
    { item: "meadow:enzian", value: 22 },
    { item: "nomansland:aconite", value: 24 },
    { item: "herbalbrews:lavender", value: 22 },
    { item: "windswept:foxglove", value: 22 },
    { item: "nomansland:wild_mint", value: 23 },
    { item: "windswept:brittlebush", value: 25 },
    { item: "atmospheric:firethorn", value: 25 },
    { item: "windswept:mimosa", value: 25 },
    { item: "windswept:lupine", value: 26 },
    { item: "meadow:eriophorum", value: 26 },
    { item: "meadow:tall_eriophorum", value: 28 },
    { item: "oreganized:datura", value: 28 },
    { item: "oreganized:purple_datura", value: 28 },
    { item: "nomansland:autumn_crocus", value: 28 },
    { item: "atmospheric:forsythia", value: 30 },
    { item: "meadow:saxifrage", value: 30 },
    { item: "herbalbrews:hibiscus", value: 30 },
    { item: "windswept:lions_tail", value: 30 },
    { item: "ribbits:swamp_daisy", value: 38 },
    { item: "minecraft:closed_eyeblossom", value: 32 },
    { item: "minecraft:cactus_flower", value: 32 },
    { item: "atmospheric:warm_monkey_brush", value: 32 },
    { item: "atmospheric:hot_monkey_brush", value: 36 },
    { item: "atmospheric:scalding_monkey_brush", value: 40 },
    { item: "nomansland:rafflesia", value: 48 },
    { item: "atmospheric:yucca_flower", value: 58 },
    { item: "atmospheric:tall_yucca_flower", value: 60 },
    { item: "buzzier_bees:buttercup", value: 64 },
    { item: "minecraft:torchflower", value: 64 },
    { item: "windswept:snowdrop", value: 70 },
    { item: "minecraft:pitcher_plant", value: 72 },
    { item: "minecraft:wither_rose", value: 77 },
    { item: "minecraft:open_eyeblossom", value: 64 },
    { item: "windswept:nightshade", value: 104 },
    { item: "nomansland:starflower", value: 253 },
]
global.getSaleData = (value, processors, customProcessor) => {
    let resolvedProcessors = [
        {
            "type": "selling_bin:quality_foods_processor",
            "quality_type": {
                "quality_food:diamond": 2.0,
                "quality_food:gold": 1.5,
                "quality_food:iron": 1.25
            }
        }
    ]
    if (processors.includes("wine")) {
        resolvedProcessors.push({
            "type": "society:brew_level_processor",
            "brew_level_multiplier": {
                "0": 0.25,
                "1": 0.5,
                "2": 0.75,
                "3": 1.0,
                "4": 2.0,
                "5": 3.0,
                "6": 4.0
            }
        });
    }
    if (customProcessor) {
        resolvedProcessors.push(customProcessor)
    }
    return {
        "base_value": value,
        "processors": resolvedProcessors
    }
}

