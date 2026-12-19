
const addCrateStageLoot = (e, block, chance, min, max) => {
    e.addBlockModifier(block)
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(chance)
        .hasAnyStage("fishing_lvl_3")
        .addLoot(LootEntry.of("plentifulponds:oceanite").limitCount(min, max));

    e.addBlockModifier(block)
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(chance)
        .hasAnyStage("meteorologist")
        .addLoot(LootEntry.of("starcatcher:meteorological_bait").limitCount(min * 2, max * 2));

    e.addBlockModifier(block)
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(chance)
        .hasAnyStage("jelly_roller")
        .addLoot(LootEntry.of("starcatcher:murkwater_bait").limitCount(min * 2, max * 2));
}
LootJS.modifiers((e) => {
    addCrateStageLoot(e, 'society:wooden_fishing_crate', 0.15, 1, 2);
    addCrateStageLoot(e, 'society:mossy_fishing_crate', 0.2, 2, 3);
    addCrateStageLoot(e, 'society:treasure_fishing_crate', 0.25, 2, 4);
    e.addBlockModifier('society:treasure_fishing_crate')
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(0.1)
        .hasAnyStage("fishing_lvl_3")
        .addLoot("plentifulponds:oceanite_cluster");
    addCrateStageLoot(e, 'society:armored_fishing_crate', 0.15, 1, 2);
});
