
LootJS.modifiers((e) => {
    ["minecraft:short_grass", "minecraft:tall_grass", "farmersdelight:sandy_shrub"].forEach((block) => {
        e.addBlockModifier(block)
            .matchTool("#c:tools")
            .matchTool(ItemFilter.tag("c:tools/shear").negate())
            .randomChance(0.35)
            .hasAnyStage("foraging_lvl_1")
            .addLoot("farmersdelight:straw");
    })
    e.addBlockModifier("crittersandcompanions:silk_cocoon")
        .matchTool(ItemFilter.tag("c:tools/shear").negate())
        .hasAnyStage("foraging_lvl_2")
        .addLoot("crittersandcompanions:silk");
    ['society:juniper_bush', 'society:wild_onion_bush', 'society:leek_bush', 'society:mint_bush', 'society:morel_bush', 'society:blowball_bush', 'society:snow_yam_bush', 'society:winter_root_bush', 'society:salmonberry_bush', 'society:boysenberry_bush', 'society:cranberry_bush', 'society:crystalberry_bush'].forEach((block) => {
        e.addBlockModifier(block)
            .matchTool(ItemFilter.tag("c:tools/shear").negate())
            .randomChance(0.5)
            .hasAnyStage("gatherer")
            .modifyLoot(Ingredient.all, (itemStack) => {
                itemStack.setCount(itemStack.getCount() * 2);
                return itemStack;
            });
        e.addBlockModifier(block)
            .matchTool(ItemFilter.tag("c:tools/shear").negate())
            .hasAnyStage("botanist")
            .modifyLoot(Ingredient.all, (itemStack) => {
                itemStack.set("quality_food:quality", { level: 3, type: "quality_food:diamond" })
                return itemStack;
            });
    })
});