// // Server Scripts
// // Adds recipes using Farmer's Delight recipe types based on the maps below

// const cookingMap = [
//     ["atmospheric:orange_pudding", ["#c:eggs", "atmospheric:orange", "society:large_milk"], 200, "minecraft:bowl"]
// ]

// ServerEvents.recipes((event) => {
//     for (const [output, inputArray, container, time] of cookingMap) {
//         farmersdelightCookingHelper(event, output, inputArray, container, time)
//     }
// })


ServerEvents.recipes((e) => {
    const cuttingRecipe = (type, input, output, count) => {
        let baseRecipe = {
            type: "farmersdelight:cutting",
            ingredients: [
                {
                    item: input
                }
            ],
            result: [
                {
                    item: {
                        count: count ? count : 11,
                        id: output
                    }
                }
            ]
        }
        if (type == "chopping") {
            baseRecipe.sound = { sound_id: "minecraft:item.axe.strip" };
            baseRecipe.tool = [
                {
                    type: "farmersdelight:item_ability",
                    action: "axe_strip"
                },
                {
                    tag: "minecraft:axes"
                }
            ];
        } else if (type == "cutting") {
            baseRecipe.tool = [
                {
                    "type": "farmersdelight:item_ability",
                    "action": "knife_dig"
                },
                {
                    "tag": "c:tools/knife"
                }
            ]
        }
        e.custom(baseRecipe);
    }
    cuttingRecipe("chopping", 'minecraft:mangrove_roots', "society:sturdy_root")
    cuttingRecipe("chopping", 'minecraft:muddy_mangrove_roots', "society:sturdy_root")
    cuttingRecipe("chopping", 'minecraft:rooted_dirt', "society:sturdy_root")

    cuttingRecipe("cutting", 'meadow:cheesecake', 'meadow:cheesecake_slice', 4);
    cuttingRecipe("cutting", 'meadow:cheese_tart', 'meadow:cheese_tart_slice', 4);
    cuttingRecipe("cutting", 'meadow:sheep_cheese_wheel', 'meadow:sheep_cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:grain_cheese_wheel', 'meadow:grain_cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:cheese_wheel', 'meadow:cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:amethyst_cheese_wheel', 'meadow:amethyst_cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:warped_cheese_wheel', 'meadow:warped_cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:buffalo_cheese_wheel', 'meadow:buffalo_cheese_slice', 4);
    cuttingRecipe("cutting", 'meadow:goat_cheese_wheel', 'meadow:goat_cheese_slice', 4);
});