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
    const cuttingRecipe = (input, output) => {
        e.custom({
            type: "farmersdelight:cutting",
            ingredients: [
                {
                    item: input
                }
            ],
            result: [
                {
                    item: {
                        count: 1,
                        id: output
                    }
                }
            ],
            sound: {
                sound_id: "minecraft:item.axe.strip"
            },
            tool: [
                {
                    type: "farmersdelight:item_ability",
                    action: "axe_strip"
                },
                {
                    tag: "minecraft:axes"
                }
            ]
        })
    }
    cuttingRecipe('minecraft:mangrove_roots', "society:sturdy_root")
    cuttingRecipe('minecraft:muddy_mangrove_roots', "society:sturdy_root")
    cuttingRecipe('minecraft:rooted_dirt', "society:sturdy_root")
});