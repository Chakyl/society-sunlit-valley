if (global.RUN_DATAGEN) {
    let basicQuests = [
        {
            population: 3,
            requestedItems: [
                { item: 'starcatcher:worm', count: 10 },
                { item: 'farmersdelight:wheat_dough', count: 16 },
                { item: "minecraft:poppy", count: 4 },
            ],
        },
        {
            population: 5,
            requestedItems: [
                { item: "minecraft:raw_gold", count: 4 },
                { item: "society:oak_resin", count: 1 },
                { item: "farmersdelight:tomato", count: 1 },
                { item: "society:sap", count: 4 },
            ],
        },
        {
            population: 7,
            requestedItems: [
                { item: 'herbalbrews:green_tea', count: 1 },
                { item: "minecraft:honey_bottle", count: 4 },
                { item: 'herbalbrews:lavender_tea', count: 2 },
                { item: "meadow:alpine_poppy", count: 4 },
            ],
        },
    ];
    let crabTrapQuests = [
        {
            population: 3,
            requestedItems: [
                { item: "crabbersdelight:crab_trap_bait", count: 16 },
                { item: "farmersdelight:safety_net", count: 4 },
                { item: 'starcatcher:pearl', count: 1 },
            ],
        },
        {
            population: 5,
            requestedItems: [
                { item: "society:aquamarine", count: 4 },
                { item: "crabbersdelight:deluxe_crab_trap_bait", count: 16 },
                { tag: '#minecraft:coral_plants', count: 4 },
            ],
        },
        {
            population: 7,
            requestedItems: [
                { item: 'cluttered:mermaid_pearl', count: 4 },
                { item: "minecraft:pearlescent_froglight", count: 8 },
                { item: "minecraft:heart_of_the_sea", count: 1 },
                { item: "society:placeholder", count: 1 },
            ],
        },
    ];
    let crabTrapRewards = [
        {
            minPopulation: 2,
            item: 'minecraft:glass_bottle',
            count: 7,
            chance: 0.65,
        },
        {
            minPopulation: 4,
            item: "starcatcher:boot",
            count: 7,
            chance: 0.35,
        },
        {
            minPopulation: 5,
            item: "starcatcher:message_in_a_bottle",
            count: 1,
            chance: 0.05,
        },
        {
            minPopulation: 7,
            item: "society:canvas",
            count: 2,
            chance: 0.12,
        },
        {
            minPopulation: 7,
            item: "society:placeholder", // was Coral Fragments
            count: 16,
            chance: 0.22,
        },
        {
            minPopulation: 8,
            item: "society:placeholder", // was Treasure Chest
            count: 1,
            chance: 0.12,
        },
        {
            minPopulation: 9,
            item: "minecraft:nautilus_shell",
            count: 1,
            chance: 0.16,
        },
        {
            minPopulation: 9,
            item: "minecraft:heart_of_the_sea",
            count: 1,
            chance: 0.05,
        },
        {
            minPopulation: 10,
            item: 'cluttered:mermaid_pearl',
            count: 1,
            chance: 0.06,
        },
    ];
    let fishPondDefinitions = new Map([
        [
            "culturaldelights:squid",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'society:juniper', count: 4 },
                            { item: 'nomansland:duckweed', count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'society:river_jelly', count: 1 },
                            { item: 'nomansland:cattail', count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'society:black_sheet', count: 3 },
                            { item: 'farmersdelight:squid_ink_pasta', count: 4 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:ink_sac",
                        count: 4,
                        chance: 0.5,
                    },
                    {
                        minPopulation: 6,
                        item: "atmospheric:currant",
                        count: 8,
                        chance: 0.31,
                    },
                    {
                        minPopulation: 8,
                        item: 'supplementaries:antique_ink',
                        count: 1,
                        chance: 0.12,
                    },
                    {
                        minPopulation: 10,
                        item: 'nomansland:ink_bomb',
                        count: 1,
                        chance: 0.10,
                    },
                ],
            },
        ],
        [
            "culturaldelights:glow_squid",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'minecraft:glow_berries', count: 4 },
                            { item: 'berry_good:glowgurt', count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'darkerdepths:glowshroom', count: 4 },
                            { item: 'society:cave_carrot', count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'minecraft:glowstone_dust', count: 16 },
                            { item: 'farmersdelight:glow_berry_custard', count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'minecraft:glow_ink_sac',
                        count: 4,
                        chance: 0.5,
                    },
                    {
                        minPopulation: 6,
                        item: 'darkerdepths:glowshroom',
                        count: 8,
                        chance: 0.31,
                    },
                    {
                        minPopulation: 8,
                        item: 'society:legendary_ink',
                        count: 1,
                        chance: 0.12,
                    }
                ],
            }
        ],
        [
            "starcatcher:blue_herring",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'culturaldelights:pickle_crate', count: 1 },
                            { item: "minecraft:sea_pickle", count: 16 },
                            { item: "minecraft:seagrass", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "vintagedelight:pickle", count: 4 },
                            { item: "minecraft:sea_lantern", count: 8 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "plentifulponds:oceanite", count: 3 },
                            { item: "minecraft:heart_of_the_sea", count: 4 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:prismarine_shard",
                        count: 64,
                        chance: 0.69,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:prismarine_crystals",
                        count: 32,
                        chance: 0.41,
                    },
                    {
                        minPopulation: 8,
                        item: "society:aquamagical_dust",
                        count: 1,
                        chance: 0.18,
                    },
                ],
            },
        ],
        [
            "minecraft:pufferfish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:rotten_flesh", count: 16 },
                            { item: "minecraft:poisonous_potato", count: 4 },
                            { item: "farmersdelight:rotten_tomato", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'farmersdelight:wheat_dough', count: 4 },
                            { item: "herbalbrews:yerba_mate_tea", count: 1 },
                            { item: 'minecraft:spider_eye', count: 8 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "veggiesdelight:stuffed_bellpeppers_block", count: 4 },
                            { item: 'minecraft:sulfur_spike', count: 4 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'minecraft:fermented_spider_eye',
                        count: 8,
                        chance: 0.6,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:slime_ball",
                        count: 16,
                        chance: 0.43,
                    },
                    {
                        minPopulation: 7,
                        item: "society:jamborite",
                        count: 2,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 8,
                        item: "society:placeholder", // was Glass Spines
                        count: 8,
                        chance: 0.43,
                    },
                    {
                        minPopulation: 8,
                        item: 'minecraft:sulfur_spike',
                        count: 32,
                        chance: 0.60,
                    },
                ],
            },
        ],
        [
            'starcatcher:dusktail_snapper',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "etcetera:black_sweater", count: 1 },
                            { item: "minecraft:black_cushion", count: 16 }
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "farmersdelight:apple_cider", count: 1 },
                            { item: "society:cinnamon_coffee", count: 1 }
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:bowl_of_soul", count: 3 }
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 2,
                        item: "etcetera:rubber",
                        count: 4,
                        chance: 0.74,
                    },
                    {
                        minPopulation: 3,
                        item: "minecraft:cinnabar",
                        count: 32,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 6,
                        item: 'orchard:cinnamon',
                        count: 4,
                        chance: 0.32,
                    },
                ],
            },
        ],
        [
            'starcatcher:bluegigi',
            {
                quests: basicQuests,
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:kelp",
                        count: 64,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 10,
                        item: "society:husbandry_hourly",
                        count: 1,
                        chance: 0.15,
                    },
                ],
            },
        ],
        [
            'starcatcher:silverveil_perch',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:diorite", count: 32 },
                            { item: "minecraft:pumpkin", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:clay", count: 8 },
                            { item: "supplementaries:soap_block", count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "artisan_machines:broken_clock", count: 1 },
                            { item: "supplementaries:hourglass", count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:diorite",
                        count: 64,
                        chance: 0.89,
                    },
                    {
                        minPopulation: 6,
                        item: "society:marble",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:oak_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:spruce_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:birch_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:jungle_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:acacia_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:dark_oak_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:mangrove_clock",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:cherry_clock",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:sludge_catfish',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "meadow:pine_log", count: 64 },
                            { item: "society:salmonberry", count: 16 },
                            { item: "meadow:alpine_poppy", count: 3 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'starcatcher:almighty_worm', count: 16 },
                            { item: 'starcatcher:seeking_worm', count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'society:plant_nutrients', count: 64 }
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'starcatcher:worm',
                        count: 8,
                        chance: 0.25,
                    },
                    {
                        minPopulation: 6,
                        item: 'furniture:trash_bag',
                        count: 1,
                        chance: 0.20,
                    },
                    {
                        minPopulation: 8,
                        item: 'starcatcher:seeking_worm',
                        count: 4,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 10,
                        item: 'society:plant_nutrients',
                        count: 8,
                        chance: 0.2,
                    },
                ],
            },
        ],
        [
            "minecraft:salmon",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "meadow:alpine_poppy", count: 3 },
                            { item: 'meadow:saxifrage', count: 3 },
                            { item: 'meadow:eriophorum', count: 3 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:oak_log", count: 64 },
                            { item: "artisan_machines:tapper", count: 8 },
                            { item: "minecraft:dark_oak_log", count: 64 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:salmonberry", count: 16 },
                            { item: "society:salmonberry_preserves", count: 4 },
                            { item: "society:dried_salmonberry", count: 2 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "meadow:pine_log",
                        count: 16,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 6,
                        item: 'windswept:pinecone',
                        count: 32,
                        chance: 0.31,
                    },
                    {
                        minPopulation: 8,
                        item: "society:salmonberry",
                        count: 16,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            "starcatcher:mossfin",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'minecraft:moss_block', count: 64 },
                            { item: 'starcatcher:mossy_boot', count: 1 },
                            { item: "meadow:alpine_poppy", count: 3 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'society:mossy_fishing_crate', count: 1 },
                            { item: 'windswept:moss_campion', count: 4 },
                            { item: 'society:black_sheet', count: 4 }
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:mossberry", count: 16 },
                            { item: "society:mossberry_preserves", count: 4 },
                            { item: "society:dried_mossberry", count: 2 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'minecraft:moss_block',
                        count: 64,
                        chance: 0.68,
                    },
                    {
                        minPopulation: 6,
                        item: 'windswept:dry_moss_block',
                        count: 64,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 7,
                        item: 'nomansland:beard_moss',
                        count: 4,
                        chance: 0.16,
                    },
                    {
                        minPopulation: 8,
                        item: "society:mossberry",
                        count: 3,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            "starcatcher:shadowfin",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'minecraft:moss_block', count: 64 },
                            { item: 'starcatcher:mossy_boot', count: 1 },
                            { item: "meadow:alpine_poppy", count: 3 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'society:mossy_fishing_crate', count: 1 },
                            { item: 'windswept:moss_campion', count: 4 },
                            { item: "society:mossberry", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'society:black_sheet', count: 4 }
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'darkerdepths:darkslate',
                        count: 64,
                        chance: 0.68,
                    },
                    {
                        minPopulation: 6,
                        item: 'oreganized:dark_grimstone_spyre_block',
                        count: 64,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 8,
                        item: 'society:black_sheet',
                        count: 4,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            'starcatcher:ironjaw_herring',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:raw_iron", count: 16 },
                            { item: "minecraft:iron_block", count: 8 },
                            { item: "society:earth_crystal", count: 2 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "orchard:peach", count: 3 },
                            { item: 'nomansland:sweet_tart', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:riesling_dry_white', count: 16 },
                            { item: 'society:glow_berries_preserves', count: 3 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:raw_iron",
                        count: 16,
                        chance: 0.54,
                    },
                    {
                        minPopulation: 6,
                        item: "society:earth_crystal",
                        count: 4,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 8,
                        item: "meadow:alpine_salt",
                        count: 32,
                        chance: 0.32,
                    },
                ],
            },
        ],
        [
            'starcatcher:carpenjoe',
            {
                max_population: 10,
                max_roe: 2,
                reproduction_rate: 2,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:packed_mud", count: 32 },
                            { item: "minecraft:mud", count: 48 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "veggiesdelight:cauliflower", count: 16 },
                            { item: "society:earth_crystal", count: 2 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'minecraft:pale_oak_log', count: 16 },
                            { item: 'minecraft:resin_clump', count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:mudstone",
                        count: 4,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 6,
                        item: "society:earth_crystal",
                        count: 2,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 8,
                        item: "artisan_machines:stone_hand",
                        count: 1,
                        chance: 0.08,
                    },
                ],
            },
        ],
        [
            'starcatcher:driftfin',
            {
                max_roe: 4,
                reproduction_rate: 1,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'nomansland:syruped_pear', count: 4 }
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'society:large_duck_mayonnaise', count: 1 }
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'society:dried_field_mushroom', count: 4 },
                            { item: 'nomansland:field_mushroom', count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'nomansland:pear',
                        count: 4,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 6,
                        item: 'nomansland:duckweed',
                        count: 8,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 8,
                        item: 'nomansland:field_mushroom',
                        count: 8,
                        chance: 0.8,
                    },
                ],
            },
        ],
        [
            'starcatcher:blue_crystal_fin',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "society:ginger_root_preserves", count: 2 },
                            { item: "windswept:gingerbread_cookie", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "orchard:peach", count: 3 },
                            { item: 'nomansland:maple_tart', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "minecraft:rotten_flesh", count: 64 },
                            { item: 'nomansland:frog_leg', count: 3 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 6,
                        item: "society:frozen_tear",
                        count: 6,
                        chance: 0.4,
                    },
                    {
                        minPopulation: 8,
                        item: "society:geminite",
                        count: 1,
                        chance: 0.22,
                    },
                ],
            },
        ],
        [
            // TODO
            "starcatcher:hollowbelly_darter",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: 'minecraft:pink_petals', count: 16 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:zombie_head", count: 1 },
                            { item: "minecraft:bone", count: 16 },
                            { item: 'kaleidoscope_tavern:vodka', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:vodka', count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "create:experience_nugget",
                        count: 64,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 6,
                        item: "create:experience_block",
                        count: 8,
                        chance: 0.32,
                    },
                ],
            },
        ],
        [
            'starcatcher:petal_bass',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'minecraft:pink_petals', count: 16 },   
                            { item: 'windswept:yellow_petals', count: 16 }

                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'fertileflowerbeds:wooden_flower_bed', count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'society:perfect_cherry', count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'orchard:cherry',
                        count: 4,
                        chance: 0.34,
                    },                    
                    {
                        minPopulation: 6,
                        item: 'fertileflowerbeds:wooden_flower_bed',
                        count: 1,
                        chance: 0.14,
                    },
                    {
                        minPopulation: 8,
                        item: 'society:perfect_cherry',
                        count: 1,
                        chance: 0.07,
                    },
                ],
            },
        ],
        [
            "minecraft:cod",
            {
                quests: basicQuests,
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:seagrass",
                        count: 64,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:kelp",
                        count: 32,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 10,
                        item: "wildernature:cod_catcher_banner",
                        count: 1,
                        chance: 0.01,
                    },
                ],
            },
        ],
        [
            'starcatcher:crystalback_boreal',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:calcite", count: 16 },
                            { item: 'farmersdelight:onion', count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:calcite_gem", count: 1 },
                            { item: 'farmersdelight:onion', count: 64 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:large_amethyst_milk", count: 4 },
                            { item: "meadow:piece_of_amethyst_cheese", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:calcite",
                        count: 64,
                        chance: 0.59,
                    },
                    {
                        minPopulation: 6,
                        item: "society:calcite_gem",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:oak_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:spruce_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:birch_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:jungle_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:acacia_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:dark_oak_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:mangrove_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:cherry_mirror",
                        count: 1,
                        chance: 0.08,
                    },
                ],
            },
        ],
        [
            'starcatcher:rose_siamese_fish',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "society:placeholder", count: 64 }], // Dash Panel
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'cluttered:animated_flag_rainbow', count: 64 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:prismatic_shard", count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 6,
                        item: "society:placeholder", // Dash Panel
                        count: 16,
                        chance: 0.09,
                    },
                    {
                        minPopulation: 8,
                        item: "society:prismatic_shard",
                        count: 1,
                        chance: 0.01,
                    },
                ],
            },
        ],
        [
            'starcatcher:pink_koi',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "supplementaries:candle_holder_pink", count: 4 },
                            { item: "minecraft:pink_dye", count: 16 },
                            { item: "society:fluorapatite", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:pink_petals", count: 4 },
                            { item: "minecraft:pink_tulip", count: 1 },
                            { item: 'nomansland:pink_lupine', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:string_lights_pink', count: 4 },
                            { item: 'furniture:curtain_pink', count: 1 },
                            { item: "vintagedelight:salt_lamp_pink", count: 4 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 2,
                        item: "minecraft:pink_dye",
                        count: 64,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 3,
                        item: "minecraft:cherry_log",
                        count: 64,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 4,
                        item: "society:fluorapatite",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 6,
                        item: "orchard:passion_fruit",
                        count: 5,
                        chance: 0.32,
                    }
                ],
            },
        ],
        [
            "minecraft:tropical_fish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:tube_coral_block", count: 16 },
                            { item: "minecraft:brain_coral_block", count: 16 },
                            { item: "minecraft:bubble_coral_block", count: 16 },
                            { item: "minecraft:fire_coral_block", count: 16 },
                            { item: "minecraft:horn_coral_block", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:placeholder", count: 64 }, // Palm Logs
                            { item: 'nomansland:seashells', count: 8 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:placeholder", count: 8 }, // Coconut stuff V
                            { item: "society:placeholder", count: 8 },
                            { item: "society:placeholder", count: 8 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:placeholder", // Coral Fragments
                        count: 32,
                        chance: 0.48,
                    },
                    {
                        minPopulation: 6,
                        item: "society:placeholder", // Palm Log
                        count: 32,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 8,
                        item: "society:placeholder", // Coconut
                        count: 6,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            'starcatcher:redscaled_tuna',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "supplementaries:candle_holder_red", count: 4 },
                            { item: "minecraft:red_dye", count: 16 },
                            { item: "minecraft:rose_bush", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "create:rose_quartz", count: 4 },
                            { item: "minecraft:red_tulip", count: 1 },
                            { item: 'kaleidoscope_tavern:red_queen', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'cluttered:retro_toaster_red', count: 1 },
                            { item: "numismatics:red_card", count: 1 },
                            { item: "tanukidecor:red_rocket_lamp", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:redstone",
                        count: 64,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 6,
                        item: 'kaleidoscope_tavern:red_queen',
                        count: 4,
                        chance: 0.21,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_wall_tarp",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_stall_tarp",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:wide_red_streamer",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:narrow_red_streamer",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_science_pod",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_rocket_lamp",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_clock",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:downfall_bream',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "society:ancient_fruit", count: 3 }],
                    },
                    {
                        population: 5,
                        requestedItems: [{ item: "society:ancient_fruit", count: 6 }],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:ancient_fruit", count: 12 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 8,
                        item: "society:ancient_fruit_seed",
                        count: 1,
                        chance: 0.3,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:cash_register",
                        count: 1,
                        chance: 0.22,
                    },
                ],
            },
        ],
        [
            'nomansland:billhook_bass',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:chorus_flower", count: 1 },
                            { item: "minecraft:chorus_fruit", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:forks_of_blue", count: 1 },
                            { item: "society:oak_resin", count: 3 },
                            { item: "society:placeholder", count: 4 }, // Coral Crunch
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:nutty_basil", count: 1 },
                            { item: "minecraft:emerald", count: 16 },
                            { item: "minecraft:carrot", count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'nomansland:shelf_mushroom',
                        count: 8,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 3,
                        item: "society:treated_log",
                        count: 4,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "society:hardwood",
                        count: 2,
                        chance: 0.32,
                    },
                ],
            },
        ],
        [
            'starcatcher:sun_seeking_carp',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:gold_ingot", count: 32 },
                            { item: "minecraft:raw_gold", count: 16 },
                            { item: "numismatics:crown", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:glowflower_brew', count: 1 },
                            { item: 'culturaldelights:corn_cob', count: 64 },
                            { item: "orchard:orange", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "create:precision_mechanism", count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:raw_gold",
                        count: 32,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 6,
                        item: "society:pyrite",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "create:precision_mechanism",
                        count: 1,
                        chance: 0.18,
                    },
                ],
            },
        ],
        [
            'starcatcher:dripfin',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:big_dripleaf", count: 4 },
                            { item: "minecraft:small_dripleaf", count: 4 },
                            { item: 'society:cave_carrot', count: 8 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:decorated_pot", count: 4 },
                            { item: 'culturaldelights:fried_potato', count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: 'starcatcher:dripstone_bobber', count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:dripstone_block",
                        count: 64,
                        chance: 0.69,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:pointed_dripstone",
                        count: 16,
                        chance: 0.31,
                    },
                    {
                        minPopulation: 8,
                        item: "starcatcher:dripstone_bait",
                        count: 4,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            'starcatcher:stonefish',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "create:andesite_alloy", count: 16 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:paper", count: 36 },
                            { item: "minecraft:ink_sac", count: 16 },
                            { item: "quark:paper_lantern_sakura", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:aged_jo_special_mixture", count: 1 },
                            { item: "society:aged_beer_barley", count: 1 },
                            { item: "society:aged_sheep_cheese_block", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:andesite",
                        count: 64,
                        chance: 0.69,
                    },
                    {
                        minPopulation: 6,
                        item: "create:andesite_alloy",
                        count: 8,
                        chance: 0.28,
                    },
                    {
                        minPopulation: 8,
                        item: "society:placeholder", 
                        count: 1,
                        chance: 0.08,
                    },
                ],
            },
        ],
        [
            'starcatcher:deepjaw_herring',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:emerald", count: 4 },
                            { item: 'society:hops_seeds', count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "vintagedelight:peanut", count: 32 },
                            { item: "orchard:hazelnut", count: 4 }, 
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:hazelnut_ella", count: 1 }, 
                            { item: "vintagedelight:magic_peanut", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:emerald",
                        count: 4,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 6,
                        item: 'nomansland:walnuts',
                        count: 8,
                        chance: 0.72,
                    }
                ],
            },
        ],
        [
            'starcatcher:bigeye_tuna',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'nomansland:aconite', count: 4 },
                            { item: "society:truffle_oil", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:diamond", count: 16 }
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "quark:diamond_heart", count: 1 },
                            { item: "society:truffle_tea", count: 8 },
                            { item: "plentifulponds:oceanite", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "create:raw_zinc",
                        count: 8,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 8,
                        item: "minecraft:diamond",
                        count: 8,
                        chance: 0.23,
                    },
                ],
            },
        ],
        [
            'starcatcher:agave_bream',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "society:furniture_box", count: 1 },
                            { item: "society:battery", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:furniture_box", count: 4 },
                            { item: "society:mocha", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:dirty_chai", count: 8 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 6,
                        item: "society:furniture_box",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: 'atmospheric:agave',
                        count: 8,
                        chance: 0.72,
                    },
                    {
                        minPopulation: 8,
                        item: "artisan_machines:tiny_gnome",
                        count: 1,
                        chance: 0.02,
                    },
                ],
            },
        ],
        [
            'starcatcher:lush_pike',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'minecraft:spore_blossom', count: 4 },
                            { item: "minecraft:big_dripleaf", count: 4 },
                            { item: "minecraft:small_dripleaf", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'culturaldelights:oven', count: 1 },
                            { item: 'nomansland:resin', count: 4 }, 
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: 'starcatcher:leaf_bobber', count: 1 }],
                    },
                ],
                additionalRewards: [

                    {
                        minPopulation: 4,
                        item: 'minecraft:clay',
                        count: 32,
                        chance: 0.29,
                    },
                    {
                        minPopulation: 6,
                        item: 'nomansland:resin',
                        count: 8,
                        chance: 0.41,
                    },
                    {
                        minPopulation: 8,
                        item: "starcatcher:lush_bait",
                        count: 4,
                        chance: 0.82,
                    },
                ],
            },
        ],
        [
            'starcatcher:garnet_mackerel',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:raw_copper", count: 16 },
                            { item: "minecraft:copper_block", count: 16 },
                            { item: "minecraft:melon_slice", count: 32 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:earth_crystal", count: 4 },
                            { item: 'meadow:grain_cheese_slice', count: 16 },
                            { item: "orchard:cherry", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:placeholder", count: 1 }, // Aged Cherry Wine
                            { item: "society:placeholder", count: 1 }, // Cherry Brigg
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:raw_copper",
                        count: 32,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 6,
                        item: "society:geode",
                        count: 8,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "minecraft:redstone",
                        count: 32,
                        chance: 0.32,
                    },
                ],
            },
        ],
        [
            'starcatcher:sporefish',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:mycelium", count: 16 },
                            { item: "minecraft:mushroom_stem", count: 32 },
                            { item: "minecraft:brown_mushroom_block", count: 32 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:brown_mushroom", count: 32 },
                            { item: "farmersdelight:rich_soil", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "artisan_machines:cordycep", count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:brown_mushroom",
                        count: 16,
                        chance: 0.35,
                    },
                    {
                        minPopulation: 6,
                        item: "farmersdelight:mushroom_rice",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:brown_mushroom_stool",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:brown_mushroom_lamp",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:brown_mushroom_bed",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:brown_mushroom_table",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:brown_mushroom_log_stool",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:shroomfish',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:mycelium", count: 16 },
                            { item: "minecraft:mushroom_stem", count: 32 },
                            { item: "minecraft:red_mushroom_block", count: 32 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:red_mushroom", count: 32 },
                            { item: "farmersdelight:rich_soil", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "artisan_machines:cordycep", count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:red_mushroom",
                        count: 16,
                        chance: 0.35,
                    },
                    {
                        minPopulation: 6,
                        item: 'nomansland:mashed_potatoes_with_mushrooms',
                        count: 1,
                        chance: 0.16,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_mushroom_stool",
                        count: 1,
                        chance: 0.03,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_mushroom_lamp",
                        count: 1,
                        chance: 0.3,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_mushroom_bed",
                        count: 1,
                        chance: 0.03,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_mushroom_table",
                        count: 1,
                        chance: 0.03,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_mushroom_log_stool",
                        count: 1,
                        chance: 0.03,
                    },
                ],
            },
        ],
        [
            'starcatcher:mirage_carp',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'starcatcher:lush_bait', count: 16 },
                            { item: "twigs:rhyolite", count: 16 },
                            { item: "minecraft:torchflower", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "twigs:tangerine_seashell", count: 2 },
                            { item: "minecraft:cactus", count: 16 },
                            { item: "twigs:pebble", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:prize_ticket", count: 4 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:earth_crystal",
                        count: 2,
                        chance: 0.78,
                    },
                    {
                        minPopulation: 6,
                        item: "society:geode",
                        count: 4,
                        chance: 0.33,
                    },
                    {
                        minPopulation: 8,
                        item: "society:prize_ticket",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:sandtail',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "supplementaries:candy", count: 4 },
                            { item: "orchard:lychee", count: 16 },
                            { item: 'kaleidoscope_tavern:carignan', count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:sandstone_slate", count: 1 },
                            { item: "supplementaries:candy", count: 16 },
                            { item: "orchard:plum", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:battery", count: 4 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:granite_slate",
                        count: 1,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 6,
                        item: "society:sandstone_slate",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "society:ocean_stone",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 9,
                        item: "society:battery",
                        count: 1,
                        chance: 0.33,
                    },
                ],
            },
        ],
        [
            'starcatcher:gold_fan',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "minecraft:gold_block", count: 32 }],
                    },
                    {
                        population: 5,
                        requestedItems: [{ item: "minecraft:gilded_blackstone", count: 16 }],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:golden_mayonnaise", count: 1 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:raw_gold",
                        count: 8,
                        chance: 0.2,
                    },
                    {
                        minPopulation: 6,
                        item: "numismatics:crown",
                        count: 1,
                        chance: 0.1,
                    },
                    {
                        minPopulation: 9,
                        item: "vintagedelight:golden_egg",
                        count: 1,
                        chance: 0.02,
                    },
                ],
            },
        ],
        // [
        //     "crabbersdelight:shrimp",
        //     { quests: crabTrapQuests, additionalRewards: crabTrapRewards },
        // ],
        // [
        //     "crabbersdelight:clawster",
        //     { quests: crabTrapQuests, additionalRewards: crabTrapRewards },
        // ],
        // [
        //     "crabbersdelight:crab",
        //     { quests: crabTrapQuests, additionalRewards: crabTrapRewards },
        // ],
        // [
        //     "crabbersdelight:clam",
        //     { quests: crabTrapQuests, additionalRewards: crabTrapRewards },
        // ],
        [
            'starcatcher:pyrotrout',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:quartz", count: 16 },
                            { item: "etcetera:raw_bismuth", count: 8 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'farmersdelight:cooking_pot', count: 4 },
                            { item: "minecraft:furnace", count: 32 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "minecraft:cod", count: 32 },
                            { item: "society:furniture_box", count: 4 },
                            { item: "minecraft:fire_coral", count: 16 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:coal",
                        count: 32,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 7,
                        item: "society:baryte",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_wardrobe",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_table",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_bookcase",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_dresser",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_vanity",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_armchair",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_screen",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_lamp",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_bed",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:cabana_chair",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:suneater',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:torchflower", count: 4 },
                            { item: "atmospheric:firethorn", count: 1 },
                            { item: "meadow:fire_lily", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "supplementaries:fire_pit", count: 8 },
                            { item: "minecraft:wither_skeleton_skull", count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: 'kaleidoscope_tavern:sunset_glow', count: 4 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:blaze_powder",
                        count: 8,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 4,
                        item: "minecraft:blaze_rod",
                        count: 4,
                        chance: 0.32,
                    },
                    { minPopulation: 6, item: "society:jasper", count: 1, chance: 0.12 },
                    {
                        minPopulation: 8,
                        item: "create:blaze_cake",
                        count: 4,
                        chance: 0.29,
                    },
                ],
            },
        ],
        [
            'starcatcher:embergill',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:quartz", count: 64 },
                            { item: "create:rose_quartz", count: 16 },
                            { item: "society:fire_quartz", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:gold_grape_bucket', count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "kaleidoscope_tavern:honey_wine", count: 3 }
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:quartz",
                        count: 64,
                        chance: 0.48,
                    },
                    {
                        minPopulation: 6,
                        item: "society:fire_quartz",
                        count: 4,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_lamp",
                        count: 1,
                        chance: 0.01,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_seat",
                        count: 1,
                        chance: 0.01,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_bed",
                        count: 1,
                        chance: 0.01,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_sofa",
                        count: 1,
                        chance: 0.01,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_stool",
                        count: 1,
                        chance: 0.01,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:gorgeous_counter",
                        count: 1,
                        chance: 0.01,
                    },
                ],
            },
        ],
        [
            'starcatcher:obsidian_crab',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:obsidian", count: 16 },
                            { item: "minecraft:crying_obsidian", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [{ item: 'society:dried_gold_grape', count: 16 }],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: 'kaleidoscope_tavern:honey_wine', count: 2 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:obsidian",
                        count: 16,
                        chance: 0.48,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:crying_obsidian",
                        count: 4,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 8,
                        item: "society:pure_obsidian",
                        count: 1,
                        chance: 0.22,
                    },
                ],
            },
        ],
        [
            'starcatcher:magma_fish',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "society:magma_geode", count: 8 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:ochre_froglight", count: 8 },
                            { item: "minecraft:verdant_froglight", count: 8 },
                            { item: "minecraft:pearlescent_froglight", count: 8 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "society:lava_jelly", count: 2 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 3,
                        item: "minecraft:magma_cream",
                        count: 48,
                        chance: 0.43,
                    },
                    {
                        minPopulation: 5,
                        item: "minecraft:magma_block",
                        count: 16,
                        chance: 0.23,
                    },
                    {
                        minPopulation: 5,
                        item: "society:magma_geode",
                        count: 8,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 7,
                        item: "society:basalt_shard",
                        count: 1,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "society:lava_jelly",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            'starcatcher:glowstone_pufferfish',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'vintagedelight:glow_berry_jam_bottle', count: 4 },
                            { item: 'farmersdelight:glow_berry_custard', count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:glowflower_brew', count: 1 },
                            { item: 'starcatcher_delight:glow_berry_taiyaki', count: 1 },
                            { item: "vintagedelight:glow_berry_mason_jar", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "farmersdelight:glow_berry_custard", count: 8 },
                            { item: "kaleidoscope_tavern:glowflower_brew", count: 2 },
                            { item: "orchard:orange", count: 16 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 3,
                        item: "minecraft:glowstone_dust",
                        count: 32,
                        chance: 0.27,
                    },
                    { minPopulation: 5, item: "society:topaz", count: 1, chance: 0.22 },
                    {
                        minPopulation: 7,
                        item: "minecraft:glowstone",
                        count: 16,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:blue_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:green_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:pink_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:purple_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:red_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:turquoise_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                    {
                        minPopulation: 9,
                        item: "tanukidecor:yellow_rocket_lamp",
                        count: 1,
                        chance: 0.02,
                    },
                ],
            },
        ],
        [
            'starcatcher:willish',
            {
                lava: true,
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:nether_bricks", count: 16 },
                            { item: "minecraft:wither_skeleton_skull", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:placeholder", count: 1 }, // Lava Sponge
                            { item: "society:lava_jelly", count: 4 },
                            { item: "society:magma_geode", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "minecraft:nether_star", count: 1 },
                            { item: "minecraft:netherite_ingot", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    { minPopulation: 6, item: "society:ruby", count: 1, chance: 0.22 },
                    {
                        minPopulation: 8,
                        item: "minecraft:netherite_scrap",
                        count: 1,
                        chance: 0.09,
                    },
                ],
            },
        ],
        // [
        //     "society:neptuna",
        //     {
        //         quests: [
        //             {
        //                 population: 3,
        //                 requestedItems: [
        //                     { item: "society:aquamagical_dust", count: 1 },
        //                     { item: "plentifulponds:oceanite", count: 2 },
        //                     { item: "aquaculture:neptunes_bounty", count: 1 },
        //                 ],
        //             },
        //             {
        //                 population: 5,
        //                 requestedItems: [
        //                     { item: "aquaculture:neptunium_sword", count: 1 },
        //                     { item: "aquaculture:neptunium_chestplate", count: 1 },
        //                 ],
        //             },
        //             {
        //                 population: 7,
        //                 requestedItems: [{ item: "society:heart_of_neptunium", count: 1 }],
        //             },
        //         ],
        //         additionalRewards: [
        //             {
        //                 minPopulation: 4,
        //                 item: "aquaculture:neptunium_nugget",
        //                 count: 3,
        //                 chance: 0.15,
        //             },
        //             {
        //                 minPopulation: 6,
        //                 item: "plentifulponds:oceanite",
        //                 count: 1,
        //                 chance: 0.08,
        //             },
        //             {
        //                 minPopulation: 8,
        //                 item: "society:aquamagical_dust",
        //                 count: 1,
        //                 chance: 0.13,
        //             },
        //             {
        //                 minPopulation: 10,
        //                 item: "society:pristine_neptunite",
        //                 count: 4,
        //                 chance: 0.12,
        //             },
        //         ],
        //     },
        // ],
        [
            "unusualfishmod:raw_sneep_snorp",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:lapis_lazuli", count: 48 },
                            { item: "herbalbrews:hibiscus_tea", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [{ item: 'kaleidoscope_tavern:carignan', count: 1 }],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'starcatcher:pearl', count: 1 },
                            { item: "society:placeholder", count: 64 }, // Coral Fragments
                            { item: "plentifulponds:oceanite", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:lapis_lazuli",
                        count: 16,
                        chance: 0.33,
                    },
                    {
                        minPopulation: 6,
                        item: "society:aerinite",
                        count: 3,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 10,
                        item: "society:wet_weekly",
                        count: 1,
                        chance: 0.08,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_beaked_herring",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "farmersdelight:red_mushroom_colony", count: 4 },
                            { item: "meadow:alpine_salt", count: 32 },
                            { item: "vintagedelight:salt_lamp_light_blue", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:vodka', count: 8 },
                            { item: 'kaleidoscope_tavern:whiskey', count: 6 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:geode", count: 32 },
                            { item: "society:frozen_geode", count: 16 },
                            { item: "society:magma_geode", count: 16 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "meadow:cobbled_limestone",
                        count: 64,
                        chance: 0.69,
                    },
                    {
                        minPopulation: 6,
                        item: "create:raw_zinc",
                        count: 16,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 10,
                        item: "society:mining_monthly",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_picklefish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:sea_pickle", count: 32 },
                            { item: "society:placeholder", count: 8 }, // Sea Pickle Juice
                            { item: "vintagedelight:pickled_egg", count: 10 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "vintagedelight:pickled_pitcher_pod", count: 4 },
                            { item: "vintagedelight:pickle_soup", count: 4 },
                            { item: "vintagedelight:pickled_beetroot", count: 64 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "vintagedelight:century_egg", count: 8 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 2,
                        item: "minecraft:sulfur",
                        count: 32,
                        chance: 0.54,
                    },
                    {
                        minPopulation: 4,
                        item: "minecraft:sea_pickle",
                        count: 4,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 4,
                        item: "society:pickled_cucumber",
                        count: 8,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 6,
                        item: "vintagedelight:cucumber",
                        count: 8,
                        chance: 0.09,
                    }
                ],
            },
        ],
        [
            "unusualfishmod:raw_forkfish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "farmersdelight:iron_knife", count: 1 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:raw_iron", count: 48 },
                            { item: "society:placeholder", count: 1 }, // Pitchfork
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "minecraft:sponge", count: 4 },
                            { item: "minecraft:heart_of_the_sea", count: 1 },
                            { item: "minecraft:sea_lantern", count: 32 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "quark:iron_rod",
                        count: 8,
                        chance: 0.23,
                    },
                    {
                        minPopulation: 7,
                        item: "minecraft:trident",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "unusualfishmod:prismarine_spear",
                        count: 1,
                        chance: 0.01,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_frosty_fin",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'snowpig:frozen_porkchop', count: 8 },
                            { item: "society:brown_sheet", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "snuffles:snuffle_fluff", count: 4 },
                            { item: "species:frozen_meat", count: 4 },
                            { item: "society:cinnamon_coffee", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:frozen_geode", count: 16 },
                            { item: "extractinator:slush", count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:ice",
                        count: 16,
                        chance: 0.64,
                    },
                    {
                        minPopulation: 7,
                        item: "society:frozen_tear",
                        count: 4,
                        chance: 0.29,
                    },
                    {
                        minPopulation: 8,
                        item: "society:frozen_geode",
                        count: 8,
                        chance: 0.22,
                    },
                ],
            },
        ],
        // [
        //     "unusualfishmod:raw_sailor_barb",
        //     {
        //         quests: [
        //             {
        //                 population: 3,
        //                 requestedItems: [
        //                     { item: "society:canvas", count: 2 },
        //                     { item: "smallships:sail", count: 1 },
        //                     { item: "smallships:cannon", count: 1 },
        //                 ],
        //             },
        //             {
        //                 population: 5,
        //                 requestedItems: [
        //                     { item: "society:canvas", count: 8 },
        //                     { item: "smallships:jungle_cog", count: 1 },
        //                     { item: "smallships:cannon_ball", count: 16 },
        //                 ],
        //             },
        //             {
        //                 population: 7,
        //                 requestedItems: [
        //                     { item: "society:oak_resin", count: 32 },
        //                     { item: "smallships:mangrove_brigg", count: 1 },
        //                     { item: "railways:riveted_locometal", count: 64 },
        //                 ],
        //             },
        //         ],
        //         additionalRewards: [
        //             {
        //                 minPopulation: 4,
        //                 item: "smallships:sail",
        //                 count: 1,
        //                 chance: 0.21,
        //             },
        //             {
        //                 minPopulation: 6,
        //                 item: "society:canvas",
        //                 count: 4,
        //                 chance: 0.22,
        //             },
        //             {
        //                 minPopulation: 8,
        //                 item: "species:coil",
        //                 count: 4,
        //                 chance: 0.14,
        //             },
        //             {
        //                 minPopulation: 8,
        //                 item: "railways:riveted_locometal",
        //                 count: 64,
        //                 chance: 0.24,
        //             },
        //         ],
        //     },
        // ],
        [
            "unusualfishmod:raw_aero_mono", // Resume here
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:tuff", count: 64 },
                            { item: "quark:bottled_cloud", count: 1 },
                            { item: "moreminecarts:levitation_powder", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:breeze_rod", count: 4 },
                            { item: "create:asurine", count: 64 },
                            { item: "minecraft:ominous_trial_key", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "windswept:dream_catcher", count: 16 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:tuff",
                        count: 64,
                        chance: 0.59,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:breeze_rod",
                        count: 8,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 4,
                        item: "create:asurine",
                        count: 48,
                        chance: 0.49,
                    },
                    {
                        minPopulation: 8,
                        item: "chimes:glass_bells",
                        count: 1,
                        chance: 0.1,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_bark_angelfish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "farmersdelight:tree_bark", count: 64 },
                            { item: "minecraft:stripped_oak_log", count: 32 },
                            { item: "minecraft:stripped_dark_oak_log", count: 32 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:oak_log", count: 64 },
                            { item: "artisan_machines:tapper", count: 8 },
                            { item: "minecraft:dark_oak_log", count: 64 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:oak_resin", count: 16 },
                            { item: "society:pine_tar", count: 16 },
                            { item: "society:sap", count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "farmersdelight:tree_bark",
                        count: 32,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:oak_log",
                        count: 48,
                        chance: 0.31,
                    },
                    {
                        minPopulation: 7,
                        item: "minecraft:dark_oak_log",
                        count: 48,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "society:oak_resin",
                        count: 8,
                        chance: 0.22,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_drooping_gourami",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: 'kaleidoscope_tavern:green_grape', count: 64 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "orchard:pawpaw", count: 32 },
                            { item: "vintagedelight:gearo_berry_bag", count: 32 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: "orchard:plum", count: 64 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:green_grape_preserves",
                        count: 8,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 6,
                        item: "vintagedelight:gearo_berry_mason_jar",
                        count: 4,
                        chance: 0.18,
                    },
                    {
                        minPopulation: 7,
                        item: "society:pawpaw_preserves",
                        count: 4,
                        chance: 0.16,
                    },
                    {
                        minPopulation: 8,
                        item: "society:plum_preserves",
                        count: 2,
                        chance: 0.16,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_demon_herring",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:trial_key", count: 8 },
                            { item: "minecraft:ominous_bottle", count: 4 },
                            { item: "minecraft:breeze_rod", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:ominous_trial_key", count: 4 },
                            { item: "minecraft:blaze_rod", count: 32 },
                            { item: "society:holy_symbol", count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:relic_trove", count: 1 },
                            { item: "society:artifact_trove", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 6,
                        item: "society:magic_rope",
                        count: 1,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 6,
                        item: "society:combat_quarterly",
                        count: 1,
                        chance: 0.04,
                    },
                    {
                        minPopulation: 8,
                        item: "species:werefang",
                        count: 4,
                        chance: 0.17,
                    },
                    {
                        minPopulation: 8,
                        item: "minecraft:totem_of_undying",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_triple_twirl_pleco",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:ender_eye", count: 8 },
                            { item: "minecraft:ender_pearl", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: 'meadow:warped_cheese_slice', count: 4 },
                            { item: "society:purple_sheet", count: 4 },
                            { item: "society:eggplant", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "minecraft:netherite_ingot", count: 4 },
                            { item: "society:aged_chorus_wine", count: 4 },
                            { item: "minecraft:end_rod", count: 16 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:ender_pearl",
                        count: 8,
                        chance: 0.27,
                    },
                    {
                        minPopulation: 6,
                        item: "createutilities:void_steel_bars",
                        count: 16,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 6,
                        item: "createutilities:void_steel_scaffolding",
                        count: 8,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 6,
                        item: "createutilities:void_steel_ladder",
                        count: 8,
                        chance: 0.12,
                    },
                    {
                        minPopulation: 8,
                        item: "createutilities:void_steel_ingot",
                        count: 1,
                        chance: 0.04,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_blind_sailfin",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:glass", count: 64 },
                            { item: "minecraft:sand", count: 64 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "etcetera:rubber", count: 16 },
                            { item: "society:bowl_of_soul", count: 1 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [{ item: 'starcatcher:oculi', count: 7 }],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:sand",
                        count: 64,
                        chance: 0.54,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:sandstone",
                        count: 32,
                        chance: 0.31,
                    }
                ],
            },
        ],
        [
            "unusualfishmod:raw_amber_goby",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "society:strawberry", count: 32 },
                            { item: "meadow:grain_cheese_wheel", count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "orchard:orange", count: 16 },
                            { item: "veggiesdelight:bellpepper", count: 32 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'atmospheric:orange_pudding', count: 32 },
                            { item: "vintagedelight:pickled_pepper", count: 32 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:lemon_stone",
                        count: 3,
                        chance: 0.24,
                    },
                    {
                        minPopulation: 6,
                        item: "unusualfishmod:relucent_shard",
                        count: 64,
                        chance: 0.42,
                    },
                    {
                        minPopulation: 4,
                        item: "create:ochrum",
                        count: 32,
                        chance: 0.49,
                    },
                    {
                        minPopulation: 8,
                        item: "unusualfishmod:crimson_shard",
                        count: 64,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 9,
                        item: "create:crimsite",
                        count: 32,
                        chance: 0.49,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_copperflame_anthias",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:oxidized_copper", count: 8 },
                            { item: "minecraft:copper_block", count: 64 }
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "minecraft:verdant_froglight", count: 8 },
                            { item: "minecraft:copper_bulb", count: 16 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:ice_wine', count: 1 },
                            { item: "plentifulponds:oceanite", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:oxidized_copper",
                        count: 16,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 6,
                        item: "create:veridium",
                        count: 48,
                        chance: 0.28,
                    },
                    {
                        minPopulation: 8,
                        item: "create:copper_casing",
                        count: 4,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 10,
                        item: "chimes:copper_chimes",
                        count: 1,
                        chance: 0.1,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_circus_fish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'kaleidoscope_tavern:whiskey', count: 8 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:large_goose_mayonnaise", count: 4 },
                            { item: "society:large_turkey_mayonnaise", count: 4 },
                            { item: "society:large_duck_mayonnaise", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:beemonican_seal", count: 1 },
                            { item: "society:wheel_of_adaptation", count: 1 },
                            { item: "society:artifact_trove", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: 'kaleidoscope_tavern:whiskey',
                        count: 4,
                        chance: 0.34,
                    },
                    {
                        minPopulation: 7,
                        item: "society:yard_work_yearly",
                        count: 1,
                        chance: 0.15,
                    },
                    {
                        minPopulation: 8,
                        item: "society:artifact_trove",
                        count: 1,
                        chance: 0.08,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_hatchetfish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:diamond", count: 8 },
                            { item: "quark:diamond_heart", count: 2 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "orchard:banana", count: 32 },
                            { item: "society:espresso", count: 4 },
                            { item: "unusualfishmod:cooked_unusual_fillet", count: 32 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "artisan_machines:charging_rod", count: 1 },
                            { item: "society:battery", count: 8 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 6,
                        item: "unusualfishmod:tendril",
                        count: 16,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "society:battery",
                        count: 4,
                        chance: 0.21,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_spindlefish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [{ item: "society:sunlit_pearl", count: 1 }],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:aged_improved_nether_fizz", count: 8 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:aged_energy_drink", count: 8 },
                            { item: "society:pristine_amethyst_chunk", count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "quark:myalite_crystal",
                        count: 32,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 4,
                        item: "minecraft:dragon_breath",
                        count: 4,
                        chance: 0.17,
                    },
                    {
                        minPopulation: 6,
                        item: "society:sparkstone",
                        count: 16,
                        chance: 0.25,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_duality_damselfish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "quark:lavender_blossom_sapling", count: 64 },
                            { item: "orchard:peach", count: 16 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:merino_wool", count: 4 },
                            { item: "society:truffle", count: 4 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "create:scorchia", count: 64 },
                            { item: "minecraft:white_concrete", count: 64 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:cobbled_deepslate",
                        count: 64,
                        chance: 0.89,
                    },
                    {
                        minPopulation: 6,
                        item: "minecraft:calcite",
                        count: 32,
                        chance: 0.59,
                    },
                    {
                        minPopulation: 8,
                        item: "create:scorchia",
                        count: 64,
                        chance: 0.32,
                    },
                    {
                        minPopulation: 9,
                        item: "minecraft:white_concrete",
                        count: 64,
                        chance: 0.45,
                    },
                ],
            },
        ],
        [
            "unusualfishmod:raw_eyelash",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "twigs:silt", count: 1 }
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "artisan_machines:black_opal", count: 1 },
                            { item: "society:tubasmoke_carton", count: 4 },
                            { item: "society:starfruit_preserves", count: 32 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:pristine_star_shards", count: 32 },
                            { item: "society:aged_dewy_star", count: 8 },
                            { item: "society:aged_star_coquito", count: 4 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "society:opal",
                        count: 1,
                        chance: 0.44,
                    },
                    {
                        minPopulation: 8,
                        item: "society:book_of_stars",
                        count: 1,
                        chance: 0.06,
                    },
                ],
            },
        ],
        [
            "crittersandcompanions:koi_fish",
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: "minecraft:amethyst_shard", count: 48 },
                            { item: "minecraft:amethyst_block", count: 16 },
                            { item: "meadow:amethyst_cheese_block", count: 1 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "society:purple_sheet", count: 4 },
                            { item: "minecraft:budding_amethyst", count: 4 },
                            { item: 'kaleidoscope_tavern:string_lights_purple', count: 2 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "orchard:plum", count: 16 },
                            { item: 'kaleidoscope_tavern:plum_wine', count: 1 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:amethyst_shard",
                        count: 8,
                        chance: 0.54,
                    },
                    {
                        minPopulation: 4,
                        item: "minecraft:amethyst_cluster",
                        count: 4,
                        chance: 0.2,
                    },
                    {
                        minPopulation: 6,
                        item: "society:amethyst_chunk",
                        count: 1,
                        chance: 0.28,
                    },
                    {
                        minPopulation: 8,
                        item: "society:production_science_pack",
                        count: 1,
                        chance: 0.1,
                    },
                    {
                        minPopulation: 10,
                        item: "chimes:amethyst_chimes",
                        count: 1,
                        chance: 0.01,
                    },
                ],
            },
        ],
        [
            'starcatcher:brassgill',
            {
                quests: [
                    {
                        population: 3,
                        requestedItems: [
                            { item: 'create:large_cogwheel', count: 16 },
                            { item: 'create:gearbox', count: 4 },
                        ],
                    },
                    {
                        population: 5,
                        requestedItems: [
                            { item: "create:brass_ingot", count: 16 },
                            { item: "windswept:ginger_root", count: 30 },
                        ],
                    },
                    {
                        population: 7,
                        requestedItems: [
                            { item: "society:furniture_box", count: 1 },
                            { item: "society:battery", count: 4 },
                            { item: "society:canvas", count: 16 },
                        ],
                    },
                ],
                additionalRewards: [
                    {
                        minPopulation: 4,
                        item: "minecraft:granite",
                        count: 64,
                        chance: 0.69,
                    },
                    {
                        minPopulation: 6,
                        item: "create:brass_ingot",
                        count: 2,
                        chance: 0.22,
                    },
                    {
                        minPopulation: 8,
                        item: "furniture:display",
                        count: 1,
                        chance: 0.16,
                    },
                ],
            },
        ],
    ]);

    let fishRoeMapping = [
        { item: "crittersandcompanions:koi_fish", hex: "#ef7639" },
        { item: "minecraft:cod", hex: "#cdb695" },
        { item: "minecraft:pufferfish", hex: "#f9b00a" }, // TODO
        { item: "minecraft:salmon", hex: "#f77673" },
        { item: "minecraft:tropical_fish", hex: "#f17226" }, // TODO
        { item: "culturaldelights:squid", hex: "#6f8697" },
        { item: "culturaldelights:glow_squid", hex: "#a3fcca" },
        { item: "starcatcher:blue_herring", hex: "#9fd9ea" },
        { item: "starcatcher:bluegigi", hex: "#d4d166" },
        { item: "starcatcher:garnet_mackerel", hex: "#874343" },
        { item: "starcatcher:ironjaw_herring", hex: "#d8d7d6" },
        { item: "starcatcher:petal_bass", hex: "#d6afc7" },
        { item: "starcatcher:pink_koi", hex: "#fccfce" },
        { item: "starcatcher:silverveil_perch", hex: "#d8c7c2" },
        { item: "starcatcher:sludge_catfish", hex: "#824545" },
        { item: "unusualfishmod:raw_beaked_herring", hex: "#7ffae5" },
        { item: "unusualfishmod:raw_blind_sailfin", hex: "#e6bfa8" },
        { item: "starcatcher:bigeye_tuna", hex: "#dacfeb" },
        { item: "starcatcher:deepjaw_herring", hex: "#d8d2e5" },
        { item: "starcatcher:dripfin", hex: "#c19693" },
        { item: "starcatcher:hollowbelly_darter", hex: "#a1f95b" }, 
        { item: "starcatcher:lush_pike", hex: "#d9fc78" },
        { item: "starcatcher:mirage_carp", hex: "#dbdbad" },
        { item: "starcatcher:mossfin", hex: "#75ad5f" },
        { item: "starcatcher:rainfin", hex: "#d8c7c2" }, // TODO
        { item: "starcatcher:redscaled_tuna", hex: "#fc7272" },
        { item: "starcatcher:shadowfin", hex: "#4b7364" }, // TODO
        { item: "starcatcher:agave_bream", hex: "#f3a595" },
        { item: "starcatcher:carpenjoe", hex: "#fcc19d" }, 
        { item: "starcatcher:downfall_bream", hex: "#d8c7c2" }, // TODO
        { item: "starcatcher:dusktail_snapper", hex: "#f29b60" },
        { item: "starcatcher:shroomfish", hex: "#af2c2c" },
        { item: "starcatcher:blue_crystal_fin", hex: "#cdeafc" },
        // TODO
        { item: "starcatcher:crystalback_boreal", hex: "#999999" },
        { item: "starcatcher:frostgill_chub", hex: "#999999" },
        { item: "starcatcher:rose_siamese_fish", hex: "#999999" },
        { item: "starcatcher:sandtail", hex: "#999999" },
        { item: "starcatcher:sporefish", hex: "#999999" },
        { item: "starcatcher:rockgill", hex: "#999999" },
        { item: "starcatcher:peakdweller", hex: "#999999" },
        { item: "starcatcher:ripple_catfish", hex: "#999999" },
        { item: "starcatcher:frostjaw_trout", hex: "#999999" },
        { item: "starcatcher:blue_ice_pike", hex: "#999999" },
        { item: "starcatcher:aurora", hex: "#999999" },
        { item: "starcatcher:scorchfish", hex: "#999999" },
        { item: "starcatcher:oasis_sturgeon", hex: "#999999" },
        { item: "starcatcher:sage_catfish", hex: "#999999" },
        { item: "starcatcher:pale_carp", hex: "#999999" },
        { item: "starcatcher:blossomfish", hex: "#999999" },
        { item: "starcatcher:vesani", hex: "#999999" },
        { item: "starcatcher:sunflower_carp", hex: "#999999" },
        { item: "starcatcher:cloudfin", hex: "#999999" },
        { item: "starcatcher:crystalback_sturgeon", hex: "#999999" },
        { item: "starcatcher:azure_crystalback_minnow", hex: "#999999" },
        { item: "starcatcher:joel", hex: "#999999" },
        { item: "starcatcher:amethystback", hex: "#999999" },
        { item: "starcatcher:stonefish", hex: "#999999" },
        { item: "starcatcher:fossilized_angelfish", hex: "#999999" },
        { item: "starcatcher:livid_bamboo", hex: "#999999" },
        { item: "starcatcher:aquamarine_pike", hex: "#999999" },
        { item: "starcatcher:bright_amethyst_snapper", hex: "#999999" },
        { item: "starcatcher:dark_amethyst_snapper", hex: "#999999" },
        { item: "starcatcher:deepslatefish", hex: "#999999" },
        { item: "starcatcher:ward", hex: "#999999" },
        { item: "starcatcher:glowing_dark", hex: "#999999" },
        { item: "starcatcher:scalding_pike", hex: "#999999" },
        { item: "starcatcher:cinder_squid", hex: "#999999" },
        { item: "starcatcher:glowstone_seeker", hex: "#999999" },
        { item: "starcatcher:glowstone_pufferfish", hex: "#999999" },
        { item: "starcatcher:end_glow", hex: "#999999" },
        { item: "starcatcher:purple_carp", hex: "#999999" },
        { item: "starcatcher:voidfin", hex: "#999999" },
        { item: "starcatcher:spacejelly", hex: "#999999" },
        { item: "starcatcher:chorus_minnow", hex: "#999999" },
        { item: "starcatcher:nebula_squid", hex: "#999999" },
        { item: "starcatcher:coggill", hex: "#999999" },
        { item: "starcatcher:mechanical_brass_snail", hex: "#999999" },
        { item: "starcatcher:mechanical_snail", hex: "#999999" },
        { item: "starcatcher:phillipsfish", hex: "#999999" },
        { item: "starcatcher:valve", hex: "#999999" },
        { item: "starcatcher:pipehead", hex: "#999999" },
        { item: "starcatcher:cogtopus", hex: "#999999" },
        { item: "starcatcher:drive_pike", hex: "#999999" },
        { item: "starcatcher:brassgill", hex: "#999999" },
        { item: "starcatcher:meka_agave_bream", hex: "#999999" },
        { item: "starcatcher:obidontiee", hex: "#999999" },
        { item: "starcatcher:driftfin", hex: "#999999" },
        { item: "starcatcher:elderscale", hex: "#999999" },
        { item: "starcatcher:sunny_sturgeon", hex: "#999999" },
        { item: "starcatcher:twilight_koi", hex: "#999999" },
        { item: "starcatcher:sun_seeking_carp", hex: "#999999" },
        { item: "starcatcher:thunder_bass", hex: "#999999" },
        { item: "starcatcher:crystalback_trout", hex: "#999999" },
        { item: "starcatcher:wintery_pike", hex: "#999999" },
        { item: "starcatcher:cactifish", hex: "#999999" },
        { item: "starcatcher:lily_snapper", hex: "#999999" },
        { item: "starcatcher:pale_pinfish", hex: "#999999" },
        { item: "starcatcher:pinfish", hex: "#999999" },
        { item: "starcatcher:petaldrift_carp", hex: "#999999" },
        { item: "starcatcher:morganite", hex: "#999999" },
        { item: "starcatcher:icetooth_sturgeon", hex: "#999999" },
        { item: "starcatcher:boreal", hex: "#999999" },
        { item: "starcatcher:silverfin_pike", hex: "#999999" },
        { item: "starcatcher:willow_bream", hex: "#999999" },
        { item: "starcatcher:drifting_bream", hex: "#999999" },
        { item: "starcatcher:mistback_chub", hex: "#999999" },
        { item: "starcatcher:crystalback_minnow", hex: "#999999" },
        { item: "starcatcher:whiteveil", hex: "#999999" },
        { item: "starcatcher:yellowstone_fish", hex: "#999999" },
        { item: "starcatcher:vivid_moss", hex: "#999999" },
        { item: "starcatcher:the_quarrish", hex: "#999999" },
        { item: "starcatcher:ghostly_pike", hex: "#999999" },
        { item: "starcatcher:sculkfish", hex: "#999999" },
        { item: "starcatcher:suneater", hex: "#999999" },
        { item: "starcatcher:pyrotrout", hex: "#999999" },
        { item: "starcatcher:embergill", hex: "#999999" },
        { item: "starcatcher:magma_fish", hex: "#999999" },
        { item: "starcatcher:willish", hex: "#999999" },
        { item: "starcatcher:cerberay", hex: "#999999" },
        { item: "starcatcher:charfish", hex: "#999999" },
        { item: "starcatcher:voidbiter", hex: "#999999" },


        { item: "unusualfishmod:raw_sneep_snorp", hex: "#19228e" },
        { item: "unusualfishmod:raw_circus_fish", hex: "#9b3c2b" },
        { item: "unusualfishmod:raw_sailor_barb", hex: "#bac990" }, // TODO
        // TODO
        { item: "unusualfishmod:raw_picklefish", hex: "#6f7a41" },
        { item: "unusualfishmod:raw_forkfish", hex: "#9f9734" },
        { item: "unusualfishmod:raw_demon_herring", hex: "#ec782f" },
        { item: "unusualfishmod:raw_triple_twirl_pleco", hex: "#415668" },
        { item: "unusualfishmod:raw_copperflame_anthias", hex: "#45c380" },
        { item: "unusualfishmod:raw_drooping_gourami", hex: "#a61377" },
        { item: "unusualfishmod:raw_duality_damselfish", hex: "#afb3b6" },
        { item: "unusualfishmod:raw_frosty_fin", hex: "#91b2c8" },
        { item: "unusualfishmod:raw_aero_mono", hex: "#617c92" },
        { item: "unusualfishmod:raw_hatchetfish", hex: "#b43e5a" },
        { item: "unusualfishmod:raw_spindlefish", hex: "#f575f5" },
        { item: "unusualfishmod:raw_bark_angelfish", hex: "#755838" },
        { item: "unusualfishmod:raw_amber_goby", hex: "#fcae2a" },
        { item: "unusualfishmod:raw_eyelash", hex: "#dc66a0" },
        // Sunlit Lands
        { item: "starcatcher:lightning_bass", hex: "#999999" },
        // Legendary
        { item: "starcatcher:gold_fan", hex: "#999999" },
    ];

    // TODO: Add water type
    Array.from(fishPondDefinitions.keys()).forEach((fishID) => {
        let pondData = fishPondDefinitions.get(fishID);
        let roeHex = fishRoeMapping.find((fish) => fish.item === fishID)?.hex;
        let fishCostEntry = global.FISH.find((fish) => fish.item === fishID);
        let price = fishCostEntry ? fishCostEntry.value : 50;
        let pondJson = {
            color: roeHex ? roeHex : "#ffffff",
            fish: fishID,
            max_population: 10,
            max_roe: 1,
            reproduction_rate: pondData.reproduction_rate ? pondData.reproduction_rate : Math.floor(price / 50),
            quests: pondData.quests.map((quest) => ({
                population: quest.population,
                requested_items: quest.requestedItems.map((request) => ({
                    id: request.item,
                    count: request.count
                }))
            }))
        }

        if (pondData.additionalRewards != undefined) {
            pondJson.drops = pondData.additionalRewards.map((reward) => ({
                min_population: reward.minPopulation,
                drop: {
                    id: reward.item,
                    count: reward.count
                },
                chance: reward.chance
            }));
        }
        let splitId = fishID.split(":")
        JsonIO.write(`kubejs/data/${splitId[0]}/plentifulponds/ponds/${splitId[1]}.json`, pondJson);
    });


    // Graveyard
    //     [
    //         'starcatcher:petal_bass',
    //         {
    //             quests: [
    //                 {
    //                     population: 3,
    //                     requestedItems: [{ item: "minecraft:experience_bottle", count: 16 }],
    //                 },
    //                 {
    //                     population: 5,
    //                     requestedItems: [
    //                         { item: "minecraft:zombie_head", count: 1 },
    //                         { item: "minecraft:bone", count: 16 },
    //                         { item: 'kaleidoscope_tavern:vodka', count: 1 },
    //                     ],
    //                 },
    //                 {
    //                     population: 7,
    //                     requestedItems: [
    //                         {
    //                             item: "create_enchantment_industry:hyper_experience_bottle",
    //                             count: 4,
    //                         },
    //                         { item: 'kaleidoscope_tavern:vodka', count: 1 },
    //                     ],
    //                 },
    //             ],
    //             additionalRewards: [
    //                 {
    //                     minPopulation: 4,
    //                     item: "create:experience_nugget",
    //                     count: 64,
    //                     chance: 0.64,
    //                 },
    //                 {
    //                     minPopulation: 6,
    //                     item: "create:experience_block",
    //                     count: 8,
    //                     chance: 0.32,
    //                 },
    //             ],
    //         },
    //     ],





    //                 {
    //                     minPopulation: 8,
    //                     item: "society:spinel",
    //                     count: 1,
    //                     chance: 0.12,
    //                 },



    //   [
    //     "aquaculture:catfish",
    //     {
    //       quests: [
    //         {
    //           population: 3,
    //           requestedItems: [
    //             { item: "society:aquamarine", count: 1 },
    //             { item: "minecraft:cornflower", count: 16 },
    //             { item: "vintagedelight:salt_lamp_light_blue", count: 1 },
    //           ],
    //         },
    //         {
    //           population: 5,
    //           requestedItems: [{ item: "farm_and_charm:cat_food", count: 24 }],
    //         },
    //         {
    //           population: 7,
    //           requestedItems: [
    //             { item: "minecraft:lapis_lazuli", count: 48 },
    //             { item: "minecraft:heart_of_the_sea", count: 1 },
    //             { item: "minecraft:enchanting_table", count: 1 },
    //           ],
    //         },
    //       ],
    //       additionalRewards: [
    //         {
    //           minPopulation: 4,
    //           item: "society:aquamarine",
    //           count: 4,
    //           chance: 0.44,
    //         },
    //         {
    //           minPopulation: 6,
    //           item: "society:kyanite",
    //           count: 1,
    //           chance: 0.22,
    //         },
    //         {
    //           minPopulation: 8,
    //           item: "minecraft:lapis_lazuli",
    //           count: 32,
    //           chance: 0.32,
    //         },
    //       ],
    //     },
    //   ],
}



                    // {
                    //     population: 3,
                    //     requestedItems: [
                    //         { item: "minecraft:wither_skeleton_skull", count: 1 },
                    //         { item: "minecraft:skeleton_skull", count: 1 },
                    //     ],
                    // },
                    // {
                    //     population: 5,
                    //     requestedItems: [
                    //         { item: "society:prismatic_shard", count: 1 },
                    //         { item: "minecraft:netherite_scrap", count: 16 },
                    //     ],
                    // },
                    // {
                    //     population: 7,
                    //     requestedItems: [{ item: "society:omni_geode", count: 32 }],
                    // },