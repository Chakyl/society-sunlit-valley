
const addOceanite = (e, block, chance, min, max) => {
    e.addBlockModifier(block)
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(chance)
        .hasAnyStage("fishing_lvl_3")
        .addLoot(LootEntry.of("plentifulponds:oceanite").limitCount(min, max));
}
LootJS.modifiers((e) => {
    addOceanite(e, 'society:wooden_fishing_crate', 0.15, 1, 2);
    addOceanite(e, 'society:mossy_fishing_crate', 0.2, 2, 3);
    addOceanite(e, 'society:treasure_fishing_crate', 0.2, 2, 4);
    e.addBlockModifier('society:treasure_fishing_crate')
        .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
        .randomChance(0.05)
        .hasAnyStage("fishing_lvl_3")
        .addLoot("plentifulponds:oceanite_cluster");
    addOceanite(e, 'society:armored_fishing_crate', 0.15, 1, 2);

    e.addTableModifier(LootType.FISHING)
        .hasAnyStage("fishing_lvl_6")
        .matchBiome("#minecraft:is_river")
        .addLoot("society:river_jelly");
    e.addTableModifier(LootType.FISHING)
        .matchBiome("#minecraft:is_ocean")
        .hasAnyStage("fishing_lvl_6")
        .addLoot("society:ocean_jelly");
});