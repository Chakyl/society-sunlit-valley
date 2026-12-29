if (global.RUN_DATAGEN) {
    let truffleForage = [
        {
            item: "society:truffle",
            countMult: 1,
            chance: 0.3,
            minHearts: 4,
            hasQuality: true,
            stage: {
                name: "triple_truffle",
                locale: "Triple Truffle",
                newCountMult: 3,
            },
        },
    ];

    let fineWoolForage = [
        {
            item: "society:fine_wool",
            countMult: 1,
            chance: 0.5,
            minHearts: 4,
            hasQuality: true,
        },
    ];


    let cowMilk = { sm: "society:milk", lg: "society:large_milk" };

    let sheepMilk = { sm: "society:sheep_milk", lg: "society:large_sheep_milk" };
    let types = [];
    let coop = [];
    let barn = [];
    let milkable = [];
    [
        { type: "barn", animal: "minecraft:cow", milk: { cooldown: 1, milk: cowMilk } },
        { type: "barn", animal: "apple_cows:apple_cow", milk: { cooldown: 1, milk: cowMilk } },
        { type: "barn", animal: "apple_cows:golden_apple_cow", milk: { cooldown: 2, milk: { sm: "society:amethyst_milk", lg: "society:large_amethyst_milk" } } },
        { type: "barn", animal: "apple_cows:enchanted_golden_apple_cow", milk: { cooldown: 1, milk: { sm: "society:amethyst_milk", lg: "society:large_amethyst_milk" } } },
        // TODO: Warped
        { type: "barn", animal: "meadow:wooly_cow", milk: { cooldown: 1, milk: cowMilk } },
        { type: "barn", animal: "minecraft:pig", forages: truffleForage },
        { type: "barn", animal: "snowpig:snow_pig", forages: truffleForage },
        {
            animal: "minecraft:mooshroom",
            milk: { cooldown: 1, milk: cowMilk },
            forages: [
                {
                    item: "society:truffle",
                    countMult: 1,
                    chance: 0.3,
                    minHearts: 4,
                    hasQuality: true,
                    stage: {
                        name: "triple_truffle",
                        locale: "Triple Truffle",
                        newCountMult: 3,
                    },
                },
                {
                    itemPool: [
                        "tanukidecor:brown_mushroom_log_stool",
                        "tanukidecor:red_mushroom_log_stool",
                        "tanukidecor:brown_mushroom_stool",
                        "tanukidecor:red_mushroom_stool",
                    ],
                    countMult: 1,
                    chance: 0.04,
                    minHearts: 8,
                },
            ],
        },

        { type: "barn", animal: "minecraft:sheep", forages: fineWoolForage, milk: { cooldown: 2, milk: sheepMilk } },
        { type: "barn", animal: "meadow:minisheep", forages: fineWoolForage, milk: { cooldown: 2, milk: sheepMilk } },
        {
            type: "barn",
            animal: "snuffles:snuffle",
            forages: [
                {
                    item: "society:fine_wool",
                    countMult: 1,
                    chance: 0.5,
                    minHearts: 4,
                    hasQuality: true,
                },
                {
                    item: "species:frozen_hair",
                    countMult: 4,
                    chance: 0.2,
                    minHearts: 7,
                },
            ],
        },
        {
            type: "barn",
            animal: "wildernature:minisheep",
            forages: [
                {
                    item: "society:fine_wool",
                    countMult: 1,
                    chance: 1,
                    minHearts: 6,
                    hasQuality: true,
                },
                {
                    item: "society:no_name_for_the_sheep",
                    countMult: 1,
                    chance: 0.01,
                    minHearts: 1,
                },
            ],
        },
        {
            type: "coop",
            animal: "minecraft:rabbit",
            forages: [
                {
                    item: "society:fine_wool",
                    countMult: 1,
                    chance: 0.33,
                    minHearts: 3,
                    hasQuality: true,
                    stage: { name: "coopmaster", locale: "Coopmaster", newCountMult: 2 },
                },
                {
                    item: "minecraft:rabbit_foot",
                    countMult: 1,
                    chance: 0.16,
                    minHearts: 5,
                    hasQuality: true,
                    stage: { name: "coopmaster", locale: "Coopmaster", newCountMult: 2 },
                },
                {
                    item: "wildernature:bunny_stalker_banner",
                    countMult: 1,
                    chance: 0.01,
                    minHearts: 10,
                },
            ],
        },
        {
            type: "barn",
            animal: "buzzier_bees:moobloom",
            milk: { cooldown: 2, milk: { sm: "society:amethyst_milk", lg: "society:large_amethyst_milk" } },
            // forages: [
            //   {
            //     item: "betterarcheology:growth_totem",
            //     countMult: 1,
            //     chance: 0.05,
            //     minHearts: 10,
            //   },
            // ],
        },
        {
            type: "barn",
            animal: "minecraft:sniffer",
            forages: [
                // {
                //     item: "betterarcheology:artifact_shards",
                //     countMult: 6,
                //     chance: 1,
                //     minHearts: 5,
                // },
                {
                    item: "minecraft:sniffer_egg",
                    countMult: 1,
                    chance: 0.25,
                    minHearts: 5,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "species:goober",
            forages: [
                {
                    item: "species:petrified_egg",
                    countMult: 1,
                    chance: 0.25,
                    minHearts: 5,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "species:cruncher",
            forages: [
                {
                    item: "society:scavenged_food_bag",
                    countMult: 1,
                    chance: 0.4,
                    minHearts: 1
                },
                {
                    item: "etcetera:raw_bismuth",
                    countMult: 4,
                    chance: 0.25,
                    minHearts: 5
                },
                {
                    item: "quark:dragon_scale",
                    countMult: 1,
                    chance: 0.04,
                    minHearts: 7,
                    hasQuality: true,
                },
                {
                    item: "species:cruncher_egg",
                    countMult: 1,
                    chance: 0.15,
                    minHearts: 8,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "minecraft:panda",
            forages: [
                {
                    itemPool: [
                        "orchard:mango",
                        "orchard:orange",
                        "orchard:peach",
                        "orchard:pawpaw",
                        // TODO: Orchard "orchard:banana",
                    ],
                    countMult: 2,
                    chance: 0.75,
                    minHearts: 2,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "crittersandcompanions:red_panda",
            forages: [
                {
                    item: "society:ruby",
                    countMult: 3,
                    chance: 0.3,
                    minHearts: 3,
                },
                {
                    item: "society:pristine_ruby",
                    countMult: 1,
                    chance: 0.1,
                    minHearts: 10,
                },
            ],
        },
        {
            type: "coop",
            animal: "wildernature:squirrel",
            forages: [
                {
                    item: "crittersandcompanions:acorn",
                    countMult: 4,
                    chance: 1,
                    minHearts: 1,
                    hasQuality: true,
                },
                {
                    item: "orchard:hazelnut",
                    countMult: 4,
                    chance: 0.25,
                    minHearts: 6,
                    hasQuality: true,
                },
                {
                    itemPool: [
                        "society:salmonberry",
                        "society:boysenberry",
                        "society:cranberry",
                        "society:crystalberry",
                    ],
                    countMult: 16,
                    chance: 1,
                    minHearts: 2,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "wildernature:deer",
            forages: [
                {
                    itemPool: [
                        "society:dried_sweet_berries",
                        "society:dried_blueberry",
                        "society:dried_strawberry",
                        "society:dried_gearo_berry",
                        "society:dried_glow_berries",
                    ],
                    countMult: 6,
                    chance: 0.25,
                    minHearts: 3,
                },
            ],
        },
        {
            type: "coop",
            animal: "wildernature:raccoon",
            forages: [
                {
                    itemPool: [
                        "furniture:trash_bag",
                        "society:scavenged_food_bag",
                        "starcatcher:oculi",
                        "farmersdelight:rotten_tomato",
                        'starcatcher:boot',
                        'starcatcher:mossy_boot',
                        "society:artifact_trove",
                    ],
                    countMult: 1,
                    chance: 0.5,
                    minHearts: 3,
                },
            ],
        },
        {
            type: "coop",
            animal: "minecraft:frog",
            forages: [
                {
                    item: "society:sap",
                    countMult: 8,
                    chance: 0.3,
                    minHearts: 1,
                },
                {
                    item: "society:ribbit_gadget",
                    countMult: 1,
                    chance: 0.05,
                    minHearts: 7,
                },
                {
                    itemPool: [
                        "minecraft:ochre_froglight",
                        'nomansland:vermilion_froglight',
                        "minecraft:verdant_froglight",
                        "minecraft:pearlescent_froglight",
                    ],
                    countMult: 8,
                    chance: 0.25,
                    minHearts: 5,
                },
            ],
        },
        {
            type: "barn",
            animal: "atmospheric:cochineal",
            forages: [
                {
                    item: "atmospheric:carmine_husk",
                    countMult: 8,
                    chance: 1,
                    minHearts: 1,
                },
                // {TODO: Orchard 
                //     item: "orchard:dragon_fruit",
                //     countMult: 4,
                //     chance: 0.5,
                //     minHearts: 6,
                //     hasQuality: true,
                // },
            ],
        },
        {
            type: "coop",
            animal: "minecraft:chicken",
            forages: [
                {
                    item: "minecraft:egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 1,
                    hasQuality: true,
                },
                {
                    item: "society:large_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 4,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "untitledduckmod:duck",
            forages: [
                {
                    item: "untitledduckmod:duck_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 1,
                    hasQuality: true,
                },
                {
                    item: "society:large_duck_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 4,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "untitledduckmod:goose",
            forages: [
                {
                    item: "untitledduckmod:goose_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 1,
                    hasQuality: true,
                },
                {
                    item: "society:large_goose_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 4,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "wildernature:turkey",
            forages: [
                {
                    item: "wildernature:turkey_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 1,
                    hasQuality: true,
                },
                {
                    item: "society:large_turkey_egg",
                    countMult: 1,
                    chance: 1,
                    minHearts: 4,
                    hasQuality: true,
                },
                {
                    item: "windswept:elder_feather",
                    countMult: 1,
                    chance: 0.2,
                    minHearts: 8,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "species:wraptor",
            forages: [
                {
                    item: "species:wraptor_egg",
                    countMult: 2,
                    chance: 1,
                    minHearts: 2,
                    hasQuality: true,
                },
            ],
        },
        // {
        //     type: "coop",
        //     animal: "wildernature:flamingo",
        //     forages: [
        //         {
        //             item: "society:flamingo_egg",
        //             countMult: 1,
        //             chance: 1,
        //             minHearts: 4,
        //             hasQuality: true,
        //         },
        //     ],
        // },
        // {
        //     type: "coop",
        //     animal: "wildernature:penguin",
        //     forages: [
        //         {
        //             item: "society:penguin_egg",
        //             countMult: 1,
        //             chance: 1,
        //             minHearts: 2,
        //             hasQuality: true,
        //         },
        //     ],
        // },
        {
            type: "barn",
            animal: "windswept:frostbiter",
            milk: {
                cooldown: 1,
                milk: { sm: "society:goat_milk", lg: "society:large_goat_milk" }
            },
            forages: [
                {
                    item: "windswept:frozen_branch",
                    countMult: 1,
                    chance: 0.15,
                    minHearts: 5,
                    hasQuality: true,
                },
                // {
                //     item: "betterarcheology:artifact_shards",
                //     countMult: 12,
                //     chance: 1,
                //     minHearts: 10,
                // },
            ],
        },
        {
            type: "coop",
            animal: "minecraft:bat",
            forages: [
                {
                    item: "orchard:plum",
                    countMult: 2,
                    chance: 0.15,
                    minHearts: 4,
                    hasQuality: true,
                },
                {
                    item: "atmospheric:passion_fruit",
                    countMult: 2,
                    chance: 0.10,
                    minHearts: 8,
                    hasQuality: true,
                },
                {
                    itemPool: [
                        "minecraft:apple",
                        "orchard:lychee",
                        // TODO: Orchard "orchard:banana",
                    ],
                    countMult: 3,
                    chance: 1,
                    minHearts: 2,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "crittersandcompanions:shima_enaga",
            forages: [
                {
                    item: "atmospheric:currant",
                    countMult: 8,
                    chance: 1,
                    minHearts: 2,
                    hasQuality: true,
                },
                {
                    item: "orchard:cherry",
                    countMult: 1,
                    chance: 0.65,
                    minHearts: 4,
                    hasQuality: true,
                },
                {
                    item: "society:mossberry",
                    countMult: 1,
                    chance: 0.1,
                    minHearts: 10,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "coop",
            animal: "minecraft:armadillo",
            forages: [
                {
                    item: "society:sturdy_root",
                    countMult: 1,
                    chance: 1,
                    minHearts: 0,
                },
                {
                    item: "starcatcher:almighty_worm",
                    countMult: 4,
                    chance: 0.32,
                    minHearts: 4
                },
                {
                    item: "minecraft:armadillo_scute",
                    countMult: 1,
                    chance: 0.25,
                    minHearts: 6
                }
            ],
        },
        {
            type: "barn",
            animal: "nomansland:tortoise",
            forages: [
                {
                    item: "nomansland:tortoise_egg",
                    countMult: 1,
                    chance: 0.45,
                    minHearts: 2,
                    hasQuality: true,
                },
                {
                    item: "crittersandcompanions:dragonfly_wing",
                    countMult: 1,
                    chance: 0.1,
                    minHearts: 9,
                },
                {
                    item: "orchard:starfruit",
                    countMult: 3,
                    chance: 0.12,
                    minHearts: 10,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "minecraft:turtle",
            forages: [
                {
                    item: "minecraft:turtle_egg",
                    countMult: 2,
                    chance: 0.25,
                    minHearts: 5,
                    hasQuality: true,
                },
                {
                    item: "crittersandcompanions:dragonfly_wing",
                    countMult: 1,
                    chance: 0.1,
                    minHearts: 9,
                },
                {
                    item: "orchard:starfruit",
                    countMult: 3,
                    chance: 0.12,
                    minHearts: 10,
                    hasQuality: true,
                },
            ],
        },
        {
            type: "barn",
            animal: "minecraft:goat",
            milk: {
                cooldown: 1,
                milk: { sm: "society:goat_milk", lg: "society:large_goat_milk" }
            }
        },
        {
            type: "barn",
            animal: "meadow:water_buffalo",
            milk: {
                cooldown: 1,
                milk: { sm: "society:buffalo_milk", lg: "society:large_buffalo_milk" },
            }
        },
        {
            type: "barn",
            animal: "wildernature:bison",
            milk: {
                cooldown: 1,
                milk: { sm: "society:buffalo_milk", lg: "society:large_buffalo_milk" },
            },
        },
        {
            type: "barn",
            animal: "species:mammutilation",
            milk: {
                cooldown: 2,
                milk: { sm: "species:ichor_bottle", lg: "species:ichor_bottle" },
            }
        },
    ].forEach((entry) => {
        let data = {}
        if (entry.milk) {
            milkable.push(entry.animal);
            data.milk = {};
            data.milk.small = entry.milk.milk.sm
            data.milk.large = entry.milk.milk.lg
            if (entry.milk.cooldown) data.milk.cooldown = entry.milk.cooldown;
        }
        if (entry.forages) {
            data.forage = [];
            entry.forages.forEach((forage) => {
                let indiForage = {
                    chance: forage.chance,
                    hearts_required: forage.minHearts,
                    quality: forage.hasQuality
                }
                indiForage.item = []
                if (forage.itemPool) {
                    forage.itemPool.forEach((itemPoolItem) => {
                        indiForage.item.push({
                            count: forage.countMult,
                            id: itemPoolItem
                        })
                    })
                } else {
                    indiForage.item.push({
                        count: forage.countMult,
                        id: forage.item
                    })
                }
                data.forage.push(indiForage)
            })
        }
        if (entry.type == "barn") barn.push(entry.animal);
        if (entry.type == "coop") coop.push(entry.animal);
        types.push(entry.animal);
        JsonIO.write(`kubejs/data/${entry.animal.split(":")[0]}/husbandry/definitions/${entry.animal.split(":")[1]}.json`, data);
    });

    JsonIO.write(`kubejs/data/husbandry/tags/entity_type/husbandry_animal/milkable.json`, { values: milkable });
    JsonIO.write(`kubejs/data/husbandry/tags/entity_type/husbandry_animal.json`, { values: types });
    JsonIO.write(`kubejs/data/husbandry/tags/entity_type/husbandry_animal/barn_animal.json`, { values: barn });
    JsonIO.write(`kubejs/data/husbandry/tags/entity_type/husbandry_animal/coop_animal.json`, { values: coop });
    // global.petGifts = [
    //   { animal: "buzzier_bees:grizzly_bear", gifts: ["society:beemonican_seal"] },
    //   {
    //     animal: "minecraft:wolf",
    //     gifts: ["simplehats:longfoxears", "betterarcheology:wolf_fossil"],
    //   },
    //   {
    //     animal: "minecraft:cat",
    //     gifts: ["simplehats:nekoears", "betterarcheology:ocelot_fossil"],
    //   },
    //   { animal: "quark:foxhound", gifts: ["simplehats:fireworks"] },
    //   { animal: "quark:shiba", gifts: ["simplehats:eevee_ears"] },
    //   { animal: "minecraft:allay", gifts: ["simplehats:chi_ears"] },
    //   { animal: "minecraft:horse", gifts: ["relics:horse_flute"] },
    //   { animal: "minecraft:polar_bear", gifts: ["simplehats:teddy_bear"] },
    //   { animal: "hamsters:hamster", gifts: ["society:tiny_gnome"] },
    //   { animal: "wildernature:hedgehog", gifts: ["simplehats:sonichood"] },
    //   {
    //     animal: "wildernature:red_wolf",
    //     gifts: ["betterarcheology:wolf_fossil", "wildernature:wolf_trapper_banner"],
    //   },
    //   { animal: "wildernature:owl", gifts: ["tanukidecor:owl_clock"] },
    //   { animal: "wildernature:dog", gifts: ["betterarcheology:sheep_fossil"] },
    //   {
    //     animal: "minecraft:axolotl",
    //     gifts: ["simplehats:axolotl_on_head", "beachparty:rubber_ring_axolotl"],
    //   },
    //   {
    //     animal: "crittersandcompanions:ferret",
    //     gifts: ["crittersandcompanions:jumping_spider_spawn_egg"],
    //   }
    // ];
}