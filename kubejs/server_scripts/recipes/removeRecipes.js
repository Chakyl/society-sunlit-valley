// Server Scripts
// Various methods of easily removing recipes

ServerEvents.recipes((event) => {

  const removedTypes = [
    'autowork:enriching'
  ];

  const removedIDs = [
    'passablefoliage:enchanted_book',
    'autowork:crushing/migrated/recipe_7',
    'autowork:crushing/migrated/recipe_8',
    'autowork:bulk_smelting/log_to_coal',
    "farmersdelight:golden_knife",
    "farmersdelight:iron_knife",
    "farmersdelight:diamond_knife",
    "farmersdelight:netherite_knife_smithing",
    "minecraft:stone_sword",
    "minecraft:iron_sword",
    "minecraft:golden_sword",
    "minecraft:diamond_sword",
    "minecraft:iron_hoe",
    "minecraft:iron_axe",
    "minecraft:iron_pickaxe",
    "minecraft:iron_shovel",
    "minecraft:golden_hoe",
    "minecraft:golden_axe",
    "minecraft:golden_shovel",
    "minecraft:golden_pickaxe",
    "minecraft:stone_hoe",
    "minecraft:stone_axe",
    "minecraft:stone_pickaxe",
    "minecraft:stone_shovel",
    "minecraft:diamond_hoe",
    "minecraft:diamond_axe",
    "minecraft:diamond_pickaxe",
    "minecraft:diamond_shovel",
    "minecraft:netherite_hoe_smithing",
    "minecraft:netherite_axe_smithing",
    "minecraft:netherite_pickaxe_smithing",
    "minecraft:netherite_shovel_smithing",
    "minecraft:netherite_sword_smithing",
    "minecraft:diamond_boots",
    "minecraft:iron_boots",
    "minecraft:golden_boots",
    "minecraft:chainmail_boots",
    "minecraft:netherite_boots_smithing",
    "minecraft:netherite_helmet_smithing",
    "minecraft:chainmail_helmet",
    "minecraft:chainmail_chestplate",
    "minecraft:iron_chestplate",
    "minecraft:golden_chestplate",
    "minecraft:diamond_chestplate",
    "minecraft:netherite_chestplate_smithing",
    "minecraft:diamond_leggings",
    "minecraft:netherite_leggings_smithing",
    "minecraft:diamond_helmet",
    "minecraft:iron_helmet",
    "minecraft:golden_leggings",
    "minecraft:chainmail_leggings",
    "quark:tools/crafting/pickarang_heart",
    "minecraft:iron_leggings",
    "minecraft:golden_helmet",
    "betterarcheology:iron_brush",
    "betterarcheology:diamond_brush",
    "minecraft:netherite_brush_smithing",
    "sophisticatedbackpacks:backpack",
    "sophisticatedbackpacks:iron_backpack",
  ];

  const removedInputs = [];

  const removedOutputs = [
    '/^sophisticatedbackpacks:.*upgrade.*/',
    '/^sophisticatedstorage:.*upgrade.*/',
    '/^sophisticatedstorage:.*downgrade.*/',
    '#c:seeds',
    'kaleidoscope_tavern:barrel',
    "starcatcher:aquarium",
    "starcatcher:amethyst_hook",
    "starcatcher:shiny_hook",
    "starcatcher:gold_hook",
    "starcatcher:mossy_hook",
    "starcatcher:stone_hook",
    "starcatcher:split_hook",
    "starcatcher:heavy_hook",
    "starcatcher:vanilla_hook",
    "starcatcher:copper_hook",
    "starcatcher:exposed_copper_hook",
    "starcatcher:weathered_copper_hook",
    "starcatcher:oxidised_copper_hook",
    "starcatcher:echoing_hook",
    "starcatcher:frozen_hook",
    "starcatcher:rusty_hook",
    "starcatcher:wood_hook",
    "starcatcher:clear_bobber",
    "starcatcher:steady_bobber",
    "starcatcher:dripstone_bobber",
    "starcatcher:vanilla_bobber",
    "starcatcher:leaf_bobber",
    "starcatcher:slimey_bobber",
    "starcatcher:glowing_bobber",
    "starcatcher:golden_bobber",
    "starcatcher:cloud_bobber",
    "starcatcher:almighty_worm",
    "starcatcher:seeking_worm",
    "starcatcher:gunpowder_bait",
    "starcatcher:cherry_bait",
    "starcatcher:lush_bait",
    "starcatcher:sculk_bait",
    "starcatcher:dripstone_bait",
    "starcatcher:murkwater_bait",
    "starcatcher:legendary_bait",
    "starcatcher:meteorological_bait",
    'starcatcher:targeted_bait',
    'starcatcher:starcatcher_rod',
    'meadow:cheesecake_slice',
    'meadow:cheese_tart_slice',
    'meadow:sheep_cheese_slice',
    'meadow:grain_cheese_slice',
    'meadow:cheese_slice',
    'meadow:amethyst_cheese_slice',
    'meadow:warped_cheese_slice',
    'meadow:buffalo_cheese_slice',
    'meadow:goat_cheese_slice'
  ]

  const removedMods = []

  removedTypes.forEach((type) => event.remove({ type: type }));
  removedIDs.forEach((id) => event.remove({ id: id }));
  removedInputs.forEach((input) => event.remove({ input: input }));
  removedOutputs.forEach((output) => event.remove({ output: output }));
  removedMods.forEach((mod) => event.remove({ mod: mod }));

  global.FURNITURE.forEach((output) => event.remove({ output: output }));
});
