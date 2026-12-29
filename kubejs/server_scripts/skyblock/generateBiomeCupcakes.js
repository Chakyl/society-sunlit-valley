
// const createTrade = (biome, type, itemCost, coinCount) => {
//     return {
//         offer: {
//             "item": "bakery:strawberry_cupcake",
//             "count": 1,
//             "nbt": `{display:{Name:'{\"italic\":false,\"color\":\"gold\",\"text\":\"${Component.translatable(`biome.${biome.replace(":", ".")}`).getString()} Biome Cupcake\"}',Lore:['{\"italic\":false,\"color\":\"gray\",\"text\":\"Turns a 17x17x17 area into the biome when eaten. Very tasty!\"}','{\"italic\":false,\"color\":\"green\",\"text\":\"${type} Biome\"}']},biome:\"${biome}\"}`

//         },
//         request: {
//             item: "numismatics:sun",
//             count: coinCount
//         },
//         second_request: itemCost,
//         numismatics_cost: coinCount * 4096,
//         trade_id: `trader_biome_cupcake_${biome.replace(":", "_")}`
//     };
// };

// let cupcakes = [
//     { biome: "minecraft:snowy_plains", type: "Winter", itemCost: { item: 'pamhc2trees:dragonfruititem', count: 8 }, coinCount: 8 },
//     { biome: "minecraft:frozen_peaks", type: "Winter", itemCost: { item: 'pamhc2trees:dragonfruititem', count: 8 }, coinCount: 8 },
//     { biome: "minecraft:frozen_ocean", type: "Winter", itemCost: { item: 'society:sunlit_pearl', count: 4 }, coinCount: 8 },
//     { biome: "minecraft:jungle", type: "Summer", itemCost: { item: 'society:sun_candy', count: 16 }, coinCount: 32 },
//     { biome: "minecraft:desert", type: "Summer", itemCost: { item: 'society:sun_candy', count: 16 }, coinCount: 32 },
//     { biome: "minecraft:warm_ocean", type: "Summer", itemCost: { item: 'society:magic_conch', count: 4 }, coinCount: 32 },
//     { biome: "minecraft:ocean", type: "Summer", itemCost: { item: 'society:magic_conch', count: 4 }, coinCount: 32 },
//     { biome: "minecraft:swamp", type: "Temperate", itemCost: { item: 'crabbersdelight:raw_frog_leg', count: 8 }, coinCount: 4 },
//     { biome: "minecraft:dappled_forest", type: "Temperate", itemCost: { item: 'buzzier_bees:honey_apple', count: 64 }, coinCount: 4 },
// ]

// let shopJson = {};
// let shopTrades = [];

// cupcakes.forEach((cake) => {
//     let { biome, type, itemCost, coinCount } = cake
//     shopTrades.push(createTrade(biome, type, itemCost, coinCount));
// });


// shopJson = {
//     "random_style": "per_day",
//     "rolled_count": 1,
//     trades: shopTrades
// };

// JsonIO.write(`kubejs/data/society_trading/shops/cupcakes.json`, shopJson);
