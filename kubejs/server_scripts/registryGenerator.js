const debug = false;
const CROP_VALUE_PER_DAY = 12;

// IMPORTANT: If a recipe is used in an ingredient of another recipe, it must be defined before its usage!
/**
 * Types: smoker, chopping, milling, cooking_pot, crafting_shapeless, oven, water_mixing, dry_mixing
 */
let dishes = [
    { dish: "minecraft:bread", ingredients: ["#c:foods/dough"], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:raw_pasta", ingredients: ["#c:foods/dough"], cookedCount: 1, notDish: true, type: "chopping" },
    { dish: "create:wheat_flour", ingredients: ["minecraft:wheat"], cookedCount: 4, notDish: true, type: "milling" },
    { dish: "farmersdelight:wheat_dough", ingredients: ["create:wheat_flour"], cookedCount: 4, notDish: true, type: "water_mixing" },
    { dish: "culturaldelights:corn_dough", ingredients: ["culturaldelights:corn_cob"], cookedCount: 4, notDish: true, type: "water_mixing" },
    { dish: "veggiesdelight:sweet_potato_dough", ingredients: ["veggiesdelight:sweet_potato"], cookedCount: 4, notDish: true, type: "water_mixing" },
    { dish: "vintagedelight:cucumber_dough", ingredients: ["vintagedelight:cucumber"], cookedCount: 4, notDish: true, type: "water_mixing" },

    { dish: "minecraft:baked_potato", ingredients: ["minecraft:potato"], cookedCount: 1, type: "smoker" },
    { dish: "minecraft:dried_kelp", ingredients: ["minecraft:kelp"], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:pie_crust", ingredients: ["create:wheat_flour", "#society:small_milk"], cookedCount: 1, notDish: true, type: "crafting_shapeless" },
    { dish: "farmersdelight:cabbage_leaf", ingredients: ["farmersdelight:cabbage"], cookedCount: 2, notDish: true, type: "chopping" },
    { dish: "farmersdelight:pumpkin_slice", ingredients: ["minecraft:pumpkin"], cookedCount: 4, notDish: true, type: "chopping" },
    { dish: "farmersdelight:cooked_rice", ingredients: ["farmersdelight:rice"], cookedCount: 1, notDish: true, type: "cooking_pot" },
    { dish: "culturaldelights:tortilla", ingredients: ["culturaldelights:corn_dough"], notDish: true, cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:tomato_sauce", ingredients: ["farmersdelight:tomato", "farmersdelight:tomato"], cookedCount: 1, notDish: true, type: "cooking_pot" },
    // Beef
    { dish: "minecraft:cooked_beef", ingredients: ["minecraft:beef"], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:minced_beef", ingredients: ["minecraft:beef"], cookedCount: 2, type: "chopping" },
    { dish: "farmersdelight:minced_beef", ingredients: ["meadow:raw_buffalo_meat"], cookedCount: 2, type: "chopping" },
    { dish: "farmersdelight:beef_stew", ingredients: ["#c:foods/raw_beef", "farmersdelight:onion", "minecraft:carrot"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:pasta_with_meatballs", ingredients: ["farmersdelight:minced_beef", "#c:foods/pasta", "farmersdelight:tomato_sauce"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:steak_and_broccoli", ingredients: ["minecraft:beef", "farmersdelight:rice", "veggiesdelight:broccoli"], cookedCount: 1, type: "smoker" },
    // Pork
    { dish: "farmersdelight:cooked_bacon", ingredients: ["farmersdelight:bacon"], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:smoked_ham", ingredients: ["farmersdelight:ham"], cookedCount: 1, type: "smoker" },
    { dish: "minecraft:cooked_porkchop", ingredients: ['minecraft:porkchop'], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:bacon_and_eggs", ingredients: ["farmersdelight:cooked_bacon", "farmersdelight:cooked_bacon", "#c:eggs", "#c:eggs"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:honey_glazed_ham_block", ingredients: ["minecraft:sweet_berries", "minecraft:honey_bottle", "minecraft:sweet_berries", "minecraft:sweet_berries", "farmersdelight:smoked_ham", "minecraft:sweet_berries", "farmersdelight:cooked_rice", "minecraft:bowl", "farmersdelight:cooked_rice"], cookedCount: 1, type: "oven" },
    { dish: "farmersdelight:honey_glazed_ham", ingredients: ["farmersdelight:honey_glazed_ham_block"], cookedCount: 4, type: "feast" },
    { dish: "farmersdelight:bacon_sandwich", ingredients: ["minecraft:bread", "farmersdelight:cooked_bacon", "#c:foods/leafy_green", "farmersdelight:tomato"], cookedCount: 1, type: "crafting_shapeless" },
    // Mutton
    { dish: "farmersdelight:mutton_chops", ingredients: ["minecraft:mutton"], cookedCount: 2, type: "chopping" },
    { dish: "minecraft:cooked_mutton", ingredients: ["minecraft:mutton"], cookedCount: 1, type: "smoker" },
    { dish: "farmersdelight:pasta_with_mutton_chop", ingredients: ["#c:foods/raw_mutton", "#c:foods/pasta", "farmersdelight:tomato_sauce"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:roasted_mutton_chops", ingredients: ["#c:foods/raw_mutton", "minecraft:mutton", "minecraft:bowl", "farmersdelight:cooked_rice", "farmersdelight:tomato"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:shepherds_pie_block", ingredients: ["minecraft:baked_potato", "#society:small_milk", "minecraft:baked_potato", "#c:foods/cooked_mutton", "#c:foods/cooked_mutton", "#c:foods/cooked_mutton", "farmersdelight:onion", "minecraft:bowl", "farmersdelight:onion"], cookedCount: 1, type: "oven" },
    { dish: "farmersdelight:shepherds_pie", ingredients: ["farmersdelight:shepherds_pie_block"], cookedCount: 4, type: "feast" },
    { dish: "farmersdelight:mutton_wrap", ingredients: ["culturaldelights:tortilla", "#c:foods/cooked_mutton", "#c:foods/leafy_green", "farmersdelight:onion"], cookedCount: 1, type: "crafting_shapeless" },
    // Goat
    { dish: "windswept_delights:goat_shanks", ingredients: ["windswept:goat"], cookedCount: 2, type: "chopping" },
    { dish: "windswept_delights:cooked_goat_shanks", ingredients: ["windswept_delights:goat_shanks"], cookedCount: 1, type: "smoker" },
    { dish: "windswept:cooked_goat", ingredients: ["windswept:goat"], cookedCount: 1, type: "smoker" },
    { dish: "windswept:goat_stew", ingredients: ["#c:foods/raw_goat", "minecraft:potato", "farmersdelight:rice"], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:mutton_sandwich", ingredients: ["minecraft:bread", "#c:foods/cooked_mutton", "#c:eggs", "minecraft:beetroot"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "windswept:mutton_pie", ingredients: ["#c:foods/cooked_mutton", "farmersdelight:pie_crust", "minecraft:sugar", "#c:eggs"], cookedCount: 1, type: "oven" },
    // Venison
    { dish: "wildernature:cooked_venison", ingredients: ["wildernature:venison"], cookedCount: 1, type: "smoker" },
    { dish: "society:bacon_wrapped_venison_tenderloin", ingredients: ["wildernature:venison", "farmersdelight:bacon", "farmersdelight:onion", "#c:mushrooms", "veggiesdelight:garlic"], cookedCount: 1, type: "oven" },
    { dish: "society:venison_bourguignon", ingredients: ["wildernature:venison", "minecraft:carrot", "minecraft:potato", "veggiesdelight:garlic", "meadow:alpine_salt"], cookedCount: 1, type: "oven" },
    // Poultry
    // Frog
    { dish: "nomansland:cooked_frog_leg", ingredients: ["nomansland:frog_leg"], cookedCount: 1, type: "smoker" },
    // Witch Stew, needs Cauldron?
    { dish: "nomansland:pot_of_witch_stew", ingredients: ["#c:fish", "nomansland:frog_leg", "nomansland:duckweed", "#c:mushrooms", "farmersdelight:onion"], cookedCount: 1, type: "cooking_pot" },
    { dish: "nomansland:witch_stew", ingredients: ["nomansland:pot_of_witch_stew"], cookedCount: 4, type: "feast" },
    // Buffalo - Beef
    { dish: "meadow:cooked_buffalo_meat", ingredients: ["meadow:raw_buffalo_meat"], cookedCount: 1, type: "smoker" },
    { dish: "meadow:roasted_buffalo_ham", ingredients: ["meadow:raw_buffalo_meat", "meadow:raw_buffalo_meat", "meadow:raw_buffalo_meat", "meadow:alpine_salt", "minecraft:potato", "minecraft:carrot"], cookedCount: 2, type: "cooking_pot" },
    { dish: "meadow:sausage_with_cheese", ingredients: ["meadow:raw_buffalo_meat", "meadow:alpine_salt", "#c:cheese"], cookedCount: 2, type: "cooking_pot" },
    // Venison
    { dish: "wildernature:cooked_venison", ingredients: ["windswept_delights:goat_shanks"], cookedCount: 1, type: "smoker" },
    // Chestnut
    { dish: "windswept:roasted_chestnuts", ingredients: ["windswept:chestnuts"], cookedCount: 1, type: "smoker" },
    { dish: "windswept:chestnut_soup", ingredients: ["windswept:roasted_chestnuts", "windswept:roasted_chestnuts", "minecraft:carrot", "farmersdelight:onion"], cookedCount: 1, type: "cooking_pot" },
    { dish: "windswept_delights:chestnut_risotto", ingredients: ["windswept:roasted_chestnuts", "windswept:roasted_chestnuts", "windswept:roasted_chestnuts", "#c:foods/raw_chicken", "farmersdelight:rice", "farmersdelight:onion"], cookedCount: 1, type: "cooking_pot" },

    // Bell Pepper
    { dish: "veggiesdelight:smoked_bellpepper", ingredients: ["veggiesdelight:bellpepper"], cookedCount: 1, type: "smoker" },
    { dish: "veggiesdelight:cacciatore", ingredients: ["veggiesdelight:bellpepper", "farmersdelight:tomato", 'minecraft:rabbit'], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:stuffed_bellpeppers_block", ingredients: ["veggiesdelight:bellpepper", "veggiesdelight:bellpepper", "veggiesdelight:bellpepper", "#c:raw_meat"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:stuffed_bellpepper", ingredients: ["veggiesdelight:stuffed_bellpeppers_block"], cookedCount: 3, type: "feast" },
    { dish: "veggiesdelight:shakshouka", ingredients: ["veggiesdelight:bellpepper", "farmersdelight:tomato", "#c:eggs"], cookedCount: 1, type: "cooking_pot" },
    // Broccoli
    { dish: "veggiesdelight:steak_and_broccoli", ingredients: ["veggiesdelight:broccoli", "minecraft:beef", "farmersdelight:rice"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:broccoli_soup", ingredients: ["veggiesdelight:broccoli", "veggiesdelight:broccoli", "#society:large_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:pasta_with_broccoli", ingredients: ["veggiesdelight:broccoli", "#c:foods/pasta", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:broccoli_salad", ingredients: ["veggiesdelight:broccoli", "farmersdelight:tomato", "farmersdelight:onion"], cookedCount: 1, type: "bowl" },
    // Zucchini
    { dish: "veggiesdelight:roasted_zucchini", ingredients: ["veggiesdelight:zucchini"], cookedCount: 1, type: "smoker" },
    { dish: "veggiesdelight:zucchini_sandwich", ingredients: ["minecraft:bread", "veggiesdelight:zucchini", 'farmersdelight:cabbage_leaf', "farmersdelight:tomato"], cookedCount: 1, type: "smoker" },
    { dish: "veggiesdelight:zucchini_quiche", ingredients: ["minecraft:air", "veggiesdelight:zucchini", "minecraft:air", "minecraft:air", "#c:cheese", "minecraft:air", "minecraft:air", "farmersdelight:pie_crust", "minecraft:air"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:zucchini_quiche_slice", ingredients: ["veggiesdelight:zucchini_quiche"], cookedCount: 4, type: "chopping" },
    { dish: "veggiesdelight:stuffed_zucchinis", ingredients: ["veggiesdelight:zucchini", "veggiesdelight:zucchini", "#c:raw_meat"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:stuffed_zucchini_boat", ingredients: ["#society:small_milk", "veggiesdelight:zucchini", "#c:raw_meat"], cookedCount: 1, type: "oven" },
    // Turnip
    { dish: "veggiesdelight:turnip_water", ingredients: ["veggiesdelight:turnip", "veggiesdelight:turnip", 'minecraft:sugar'], cookedCount: 1, type: "crafting_shapeless" },
    // TODO: stick?
    { dish: "veggiesdelight:turnip_mutton_skewer", ingredients: ["veggiesdelight:turnip", 'minecraft:mutton'], cookedCount: 1, type: "smoker" },
    { dish: "veggiesdelight:turnip_salad", ingredients: ["veggiesdelight:turnip", "farmersdelight:cabbage_leaf", "farmersdelight:cabbage_leaf"], cookedCount: 1, type: "bowl" },
    { dish: "veggiesdelight:turnip_cake", ingredients: ["veggiesdelight:turnip", "farmersdelight:rice", 'culturaldelights:corn_cob', '#c:foods/dough'], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:turnip_beef_stew", ingredients: ["veggiesdelight:turnip", "minecraft:carrot", 'minecraft:beef'], cookedCount: 1, type: "cooking_pot" },
    // Cauliflower
    { dish: "veggiesdelight:cauliflower_kuku", ingredients: ["veggiesdelight:cauliflower", "farmersdelight:onion", "veggiesdelight:garlic", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:cauliflower_soup", ingredients: ["veggiesdelight:cauliflower", "veggiesdelight:cauliflower", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:garlic_rice_with_cauliflower", ingredients: ["veggiesdelight:cauliflower", "veggiesdelight:garlic", "farmersdelight:cooked_rice", "#c:eggs"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:cauliflower_bread", ingredients: ["veggiesdelight:cauliflower", "#c:foods/dough"], cookedCount: 1, type: "oven" },
    // Beetroot
    { dish: "minecraft:beetroot_soup", ingredients: ["minecraft:beetroot", "minecraft:beetroot", "minecraft:beetroot"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:beetroot_brownie_tray", ingredients: ["minecraft:beetroot", "minecraft:beetroot", "minecraft:beetroot", "minecraft:cocoa_beans", "minecraft:sugar", "minecraft:cocoa_beans", "#c:eggs", "minecraft:sugar", "#c:eggs"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:beetroot_brownie", ingredients: ["veggiesdelight:beetroot_brownie_tray"], cookedCount: 4, type: "chopping" },
    { dish: "veggiesdelight:vegetables_wrap", ingredients: ["minecraft:beetroot", "#c:foods/dough", "farmersdelight:cooked_rice", "farmersdelight:onion", "#c:foods/leafy_green", "#minecraft:mushroom"], cookedCount: 1, type: "crafting_shapeless" },
    // Garlic
    { dish: "veggiesdelight:garlic_chicken_stew", ingredients: ["veggiesdelight:garlic", "#c:foods/cooked_chicken", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:garlic_baked_cod", ingredients: ["veggiesdelight:garlic", "minecraft:cod", "orchard:lemon"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:garlic_stuffed_mushrooms", ingredients: ["veggiesdelight:garlic", "farmersdelight:cabbage_leaf", "#minecraft:mushroom", "#minecraft:mushroom"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:garlic_bread", ingredients: ["minecraft:bread", "veggiesdelight:garlic"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:garlic_bread", ingredients: ["minecraft:bread", "veggiesdelight:garlic", "#c:cheese"], cookedCount: 1, type: "oven" },
    // Pumpkin
    { dish: "minecraft:pumpkin_pie", ingredients: ["minecraft:pumpkin", "minecraft:sugar", "#c:eggs"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "minecraft:pumpkin_pie", ingredients: ["farmersdelight:pumpkin_slice", "#c:eggs", "farmersdelight:pumpkin_slice", "farmersdelight:pumpkin_slice", "minecraft:sugar", "farmersdelight:pumpkin_slice", "minecraft:air", "farmersdelight:pie_crust", "minecraft:air"], cookedCount: 2, type: "oven" },
    { dish: "farmersdelight:pumpkin_soup", ingredients: ["farmersdelight:pumpkin_slice", "#c:foods/leafy_green", "#c:foods/raw_pork", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:stuffed_pumpkin_block", ingredients: ["farmersdelight:rice", "farmersdelight:onion", "minecraft:brown_mushroom", "#c:crops/potato", "#c:foods/berry", "#c:foods/vegetable"], cookedCount: 1, type: "oven" },
    { dish: "farmersdelight:stuffed_pumpkin", ingredients: ["farmersdelight:stuffed_pumpkin_block"], cookedCount: 3, type: "feast" },
    { dish: "starcatcher_delight:pumpkin_taiyaki", ingredients: ["farmersdelight:pumpkin_slice", "#c:foods/dough", "#starcatcher_delight:filet_fishes"], cookedCount: 4, type: "oven" },
    // Enable when Art. { dish: "society:pumpking_chai_latte", ingredients: ["farmersdelight:pumpkin_slice", "society:chai_blend", "#society:small_milk", "society:maple_syrup"], cookedCount: 1, type: "crafting_shapeless" },
    // Ginger
    { dish: "windswept:gingerbread_cookie", ingredients: ["windswept:ginger_root", "minecraft:sugar", "minecraft:wheat"], cookedCount: 8, type: "crafting_shapeless" },
    { dish: "windswept:christmas_pudding", ingredients: ["windswept:ginger_root", "windswept:holly_berries", "windswept:roasted_chestnuts", "minecraft:sugar", "#c:eggs", "minecraft:wheat"], cookedCount: 1, type: "oven" },
    { dish: "windswept_delights:christmas_pudding_slice", ingredients: ["windswept:christmas_pudding"], cookedCount: 4, type: "feast" },
    { dish: "windswept:ginger_tea", ingredients: ["windswept:ginger_root", "windswept:ginger_root", "minecraft:sugar"], cookedCount: 1, type: "cooking_pot" },
    // Carrots
    { dish: "veggiesdelight:carrot_cake", ingredients: ["#society:small_milk", "#society:small_milk", "#society:small_milk", "minecraft:sugar", "#c:eggs", "minecraft:wheat", "minecraft:carrot", "minecraft:carrot", "minecraft:carrot"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:carrot_cake_slice", ingredients: ["veggiesdelight:carrot_cake"], cookedCount: 7, type: "feast" },
    { dish: "minecraft:golden_carrot", ingredients: ["minecraft:gold_nugget", "minecraft:gold_nugget", "minecraft:gold_nugget", "minecraft:gold_nugget", "minecraft:carrot", "minecraft:gold_nugget", "minecraft:gold_nugget", "minecraft:gold_nugget", "minecraft:gold_nugget"], cookedCount: 1, type: "crafting_shaped" },
    { dish: "farmersdelight:vegetable_noodles", ingredients: ["minecraft:carrot", "#minecraft:mushroom", "#c:foods/pasta", "#c:foods/leafy_green", "#c:foods/vegetable"], cookedCount: 1, type: "cooking_pot" },
    { dish: "farmersdelight:vegetable_soup", ingredients: ["minecraft:carrot", "minecraft:potato", "#c:foods/vegetable", "#c:foods/leafy_green"], cookedCount: 1, type: "cooking_pot" },
    // Potato
    { dish: "farmersdelight:stuffed_potato", ingredients: ["minecraft:baked_potato", "#c:foods/cooked_beef", "#society:small_milk"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "veggiesdelight:potato_noodle", ingredients: ["minecraft:potato", "minecraft:potato", "minecraft:potato"], cookedCount: 3, type: "cooking_pot" },
    { dish: "farmersdelight:steak_and_potatoes", ingredients: ["minecraft:baked_potato", "minecraft:cooked_beef", "minecraft:bowl", "farmersdelight:onion", "farmersdelight:cooked_rice"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "minecraft:baked_potato", ingredients: ["minecraft:potato"], cookedCount: 1, type: "smoker" },
    { dish: "nomansland:mashed_potatoes_with_mushrooms", ingredients: ["#minecraft:mushroom", "#minecraft:mushroom", "#minecraft:mushroom", "minecraft:potato", "minecraft:potato"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:potato_noodles", ingredients: ["veggiesdelight:potato_noodle", "veggiesdelight:garlic", "farmersdelight:onion"], cookedCount: 1, type: "cooking_pot" },
    // Sweet Potatoes
    { dish: "veggiesdelight:baked_sweet_potato", ingredients: ["veggiesdelight:sweet_potato"], cookedCount: 1, type: "smoker" },
    { dish: "veggiesdelight:sweet_potato_pie", ingredients: ["veggiesdelight:baked_sweet_potato", "veggiesdelight:baked_sweet_potato", "veggiesdelight:baked_sweet_potato", "minecraft:sugar", "farmersdelight:pie_crust", "minecraft:sugar"], cookedCount: 1, type: "oven" },
    { dish: "veggiesdelight:sweet_potato_pie_slice", ingredients: ["veggiesdelight:sweet_potato_pie"], cookedCount: 4, type: "feast" },
    { dish: "veggiesdelight:mashed_potatoes", ingredients: ["veggiesdelight:sweet_potato", "#c:crops/potato", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:sweet_potato_pancakes", ingredients: ["veggiesdelight:sweet_potato_dough", "minecraft:honey_bottle", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "veggiesdelight:sweet_potato_cupcake", ingredients: ["veggiesdelight:sweet_potato_dough", "#c:eggs", "#society:small_milk"], cookedCount: 1, type: "oven" },
    // Cucumber
    { dish: "vintagedelight:cucumber_salad", ingredients: ["#c:foods/vegetable", "society:pickled_beetroot", "society:pickled_onion", "vintagedelight:cucumber", "minecraft:bowl"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "vintagedelight:cucumber_noodles", ingredients: ["vintagedelight:cucumber_dough"], cookedCount: 1, type: "chopping" },
    { dish: "unusualfishmod:pickledish", ingredients: ["society:pickled_cucumber", "unusualfishmod:raw_picklefish", "minecraft:bowl"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "vintagedelight:pickle_soup", ingredients: ["society:pickled_cucumber", "farmersdelight:onion", "minecraft:potato", "minecraft:bowl"], cookedCount: 1, type: "cooking_pot" },
    // Eggplant
    { dish: "culturaldelights:smoked_eggplant", ingredients: ["culturaldelights:eggplant"], cookedCount: 1, type: "smoker" },
    { dish: "culturaldelights:poached_eggplants", ingredients: ["culturaldelights:eggplant", "farmersdelight:onion", "farmersdelight:tomato_sauce", "#c:eggs"], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:eggplant_burger", ingredients: ["minecraft:bread", "culturaldelights:eggplant", "#c:foods/leafy_green", "farmersdelight:tomato"], cookedCount: 1, type: "crafting_shapeless" },
    { dish: "culturaldelights:eggplant_parmesan_block", ingredients: ["culturaldelights:eggplant", "#society:small_milk", "#c:eggs", "farmersdelight:raw_pasta", "farmersdelight:tomato_sauce", 'minecraft:bread'], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:eggplant_parmesan", ingredients: ["culturaldelights:eggplant_parmesan_block"], cookedCount: 4, type: "feast" },
    // Corn
    { dish: "culturaldelights:popcorn", ingredients: ["culturaldelights:corn_cob", "society:oil"], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:creamed_corn", ingredients: ["#society:small_milk", "culturaldelights:corn_cob", "culturaldelights:corn_cob"], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:elote", ingredients: ["#society:small_mayonnaise", "culturaldelights:corn_cob", "farmersdelight:onion", "#c:cheese"], cookedCount: 1, type: "cooking_pot" },
    // Ghost Pepper
    { dish: "vintagedelight:ghost_charcoal", ingredients: ["vintagedelight:ghost_pepper"], cookedCount: 1, type: "smoker" },
    { dish: "vintagedelight:ghostly_chili", ingredients: ["vintagedelight:ghost_pepper", "vintagedelight:ghost_pepper", "minecraft:carrot", "farmersdelight:tomato", "farmersdelight:minced_beef"], cookedCount: 1, type: "cooking_pot" },
    { dish: "culturaldelights:spicy_curry", ingredients: ["vintagedelight:ghost_pepper", "farmersdelight:tomato_sauce", "farmersdelight:cooked_rice", "farmersdelight:onion", "#society:cooked_birds", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    // Peanut
    { dish: "vintagedelight:roasted_peanut", ingredients: ["vintagedelight:peanut"], cookedCount: 1, type: "smoker" },
    { dish: "vintagedelight:pad_thai", ingredients: ["farmersdelight:raw_pasta", "farmersdelight:raw_pasta", "vintagedelight:peanut", "#c:eggs", "minecraft:dried_kelp"], cookedCount: 1, type: "cooking_pot" },
    { dish: "vintagedelight:honey_roasted_peanut", ingredients: ["vintagedelight:roasted_peanut", "vintagedelight:roasted_peanut", "vintagedelight:roasted_peanut", "vintagedelight:roasted_peanut", "vintagedelight:roasted_peanut", "minecraft:honey_bottle"], cookedCount: 5, type: "cooking_pot" },
    { dish: "vintagedelight:roasted_peanut", ingredients: ["vintagedelight:peanut"], cookedCount: 1, type: "smoker" },
    { dish: "vintagedelight:pb_j", ingredients: ["minecraft:bread", 'society:peanut_preserves', 'society:sweet_berries_preserves'], cookedCount: 1, type: "crafting_shapeless" },
    // Onion
    { dish: "farmersdelight:onion_soup", ingredients: ["farmersdelight:onion", "farmersdelight:onion", "minecraft:bread", "#society:small_milk"], cookedCount: 1, type: "cooking_pot" },
    { dish: "society:onion_rings", ingredients: ["farmersdelight:onion", "#c:foods/dough", "society:oil"], cookedCount: 2, type: "cooking_pot" },
    { dish: "society:onion_kugel", ingredients: ["farmersdelight:onion", "#c:eggs", "farmersdelight:pie_crust"], cookedCount: 1, type: "cooking_pot" },
    { dish: "society:onion_tart", ingredients: ["farmersdelight:onion", "#c:foods/dough", "#society:small_milk", "#c:cheese"], cookedCount: 1, type: "cooking_pot" },

    // Maple Syrup
    { dish: "nomansland:pancake", ingredients: ["#c:foods/dough", "#society:small_milk", "#c:eggs", "society:maple_syrup"], cookedCount: 2, type: "crafting_shapeless" },
    { dish: "nomansland:maple_tart", ingredients: ["#c:foods/dough", "#c:eggs", "society:maple_syrup"], cookedCount: 2, type: "crafting_shapeless" },
    // Cocoa Beans
    { dish: "farmersdelight:chocolate_pie", ingredients: ["minecraft:cocoa_beans", "minecraft:cocoa_beans", "minecraft:cocoa_beans", "#society:small_milk", "#society:small_milk", "#society:small_milk", "minecraft:sugar", "farmersdelight:pie_crust", "minecraft:sugar"], cookedCount: 1, type: "oven" },
    { dish: "farmersdelight:chocolate_pie_slice", ingredients: ["farmersdelight:chocolate_pie"], cookedCount: 4, type: "feast" },
    { dish: "starcatcher_delight:chocolate_taiyaki", ingredients: ["#c:foods/dough", "#starcatcher_delight:filet_fishes", "minecraft:cocoa_beans"], cookedCount: 2, type: "cooking_pot" },
    { dish: "farmersdelight:hot_cocoa", ingredients: ["#society:small_milk", "minecraft:sugar", "minecraft:cocoa_beans", "minecraft:cocoa_beans"], cookedCount: 1, type: "cooking_pot" },
    { dish: "minecraft:cookie", ingredients: ["minecraft:wheat", "minecraft:wheat", "minecraft:cocoa_beans"], cookedCount: 8, type: "crafting_shapeless" },
    // Currant
    { dish: "atmospheric:currant_muffin", ingredients: ["atmospheric:currant", "atmospheric:currant", "atmospheric:currant", "minecraft:sugar", "#c:eggs"], cookedCount: 8, type: "cooking_pot" },
    // Aloe
    { dish: "atmospheric:aloe_gel_bottle", ingredients: ["atmospheric:aloe_leaves", "atmospheric:aloe_leaves", "atmospheric:aloe_leaves", "minecraft:glass_bottle"], cookedCount: 1, type: "crafting_shapeless" },
    // Yucca
    { dish: "atmospheric:roasted_yucca_fruit", ingredients: ["atmospheric:yucca_fruit"], cookedCount: 1, type: "smoker" },
    { dish: "atmospheric:yucca_gateau", ingredients: ["atmospheric:roasted_yucca_fruit", "atmospheric:aloe_gel_bottle", "atmospheric:roasted_yucca_fruit", "minecraft:wheat", "atmospheric:yucca_flower", "minecraft:wheat"], cookedCount: 1, type: "oven" },
    { dish: "atmospheric:roasted_yucca_bundle", ingredients: ["atmospheric:yucca_bundle"], cookedCount: 1, type: "smoker" },
    // Misc
    { dish: "nomansland:trail_mix", ingredients: ["#society:nut", "#minecraft:mushroom", "#c:foods/berry"], cookedCount: 4, type: "crafting_shapeless" },

]
// TODO: Balance last
const tagFoodValues = {
    "#c:foods/dough": 16,
    "#c:mushrooms": 16,
    "#c:foods/pasta": 16,
    "#c:eggs": 16,
    "#c:raw_meat": 32,
    "#c:fish": 32,
    "#c:cheese": 64,
    "#society:small_milk": 16,
    "#society:large_milk": 64,
    "#society:small_mayonnaise": 48,
    "#society:cooked_birds": 32,
    "#c:foods/vegetable": 140,
    "#c:crops/potato": 50,
    "#society:nut": 6,
    "#minecraft:mushroom": 16,
    "#starcatcher_delight:filet_fishes": 32,
    "#c:cheese": 64,
    "#c:foods/berry": 16,
    "#c:foods/leafy_green": 96,
    "#c:foods/raw_beef": 16,
    "#c:foods/raw_pork": 32,
    "#c:foods/raw_goat": 40,
    "#c:foods/raw_mutton": 16,
    "#c:foods/raw_chicken": 8,
    "#c:foods/cooked_beef": 32,
    "#c:foods/cooked_mutton": 60,
    "#c:foods/cooked_chicken": 16,
}
const cookingStationMultipliers = {
    smoker: 1.25,
    cooking_pot: 2,
    oven: 2.5,
    bowl: 3,
    feast: 1.1,
    chopping: 1,
    milling: 1,
    crafting_shapeless: 1.15
};
const getCookingStationMult = (type) => cookingStationMultipliers[type] ?? 1;

const calculateDishValue = (ingredients, cookedCount, type) => {
    if (debug) {
        console.log("ingredients: " + ingredients)
        ingredients.forEach((ingredient) => {
            console.log((ingredient.includes("#") ? tagFoodValues[ingredient] : foodMap.get(ingredient)))
        })
    }
    let sum = ingredients.reduce((acc, ingredient) => {
        if (ingredient.includes("#")) {
            if (!Object.hasOwn(tagFoodValues, ingredient)) {
                console.error(`[SELLING BIN CALC ERROR]: Missing tag in tagFoodValues: "${ingredient}"`);
                return acc;
            }
            return acc + tagFoodValues[ingredient];
        }

        if (!foodMap.has(ingredient)) {
            console.error(`[SELLING BIN CALC ERROR]: Missing sell value for ingredient: "${ingredient}"`);
            return acc;
        }

        return acc + foodMap.get(ingredient);
    }, 0);
    if (debug) console.log(`Sum: ${sum} | After Mult: ${((sum *= getCookingStationMult(type)) / cookedCount)}`)
    return Math.floor(((sum *= getCookingStationMult(type)) / cookedCount));
}
const calculatePrice = (cropDefinition) => {
    const { dropCount, growDays, regrowDays, seasons, yearTwo, lootOnly, reeseedable, customMult, brokenBlock } = cropDefinition;
    let singleHarvest = regrowDays == undefined;
    let value = 0;
    if (singleHarvest) {
        value = CROP_VALUE_PER_DAY * growDays * 1.25;
    } else {
        value = (CROP_VALUE_PER_DAY * regrowDays) + ((CROP_VALUE_PER_DAY * (growDays - regrowDays)) / 2)
    }
    if (Array.isArray(dropCount)) {
        value /= ((dropCount[0] + dropCount[1]) / 3.25);
    } else if (dropCount > 1) {
        value /= (dropCount / 1.25);
    }
    if (seasons && seasons.length && seasons.length > 1) {
        value -= (4 * (seasons.length - 1))
    }
    if (seasons.includes("summer")) value /= 1.05
    if (reeseedable) value /= 1.25
    if (singleHarvest) value *= 1.2;
    if (growDays >= 5) {
        if (singleHarvest) value *= 1.1;
        else value *= 1.05;
    }
    if (growDays > 7) {
        if (singleHarvest) value *= 1.1;
        else value *= 1.05;
    }
    if (yearTwo) value *= 1.15;
    if (lootOnly) value *= 1.25;
    if (customMult) value *= customMult;
    if (brokenBlock) value = Math.floor(value / 9) * 9;
    return Math.round(value);
}

const mapSeasonsToIcons = (seasons) => {
    const seasonIcons = {
        spring: "Sp",
        summer: "Su",
        autumn: "Au",
        winter: "Wi"
    };

    return seasons
        .map((season) => seasonIcons[season.toLowerCase()] || "-")
        .join("/");
};

let calculateWineValue = (cropValue) => 3 * (cropValue * 3);
let calculatePreservesValue = (cropValue) => (2 * (cropValue * 2)) + 64;
let calculatePickleValue = (cropValue) => cropValue * 3;
let calculateDriedValue = (cropValue) => (5 * (cropValue * 2)) + 128;
let calculateMayoValue = (eggValue) => (2 * eggValue) + 32;
let calculateCheeseValue = (cheeseValue) => (2 * cheeseValue);
let calculatePristineValue = (baseValue) => (baseValue * 6) + 48;
let calculateSmokeFishedValue = (baseValue) => (baseValue * 4);

const formatItemName = (id) => Item.of(id).displayName.getString().replace('[', '').replace(']', '')
if (debug) {
    console.log("======================================== [ CROP CALCULAITON ] ========================================")
    console.log(`${"Crop".padEnd(27)} | ${"Grow/Regrow".padEnd(12)} | ${"Drop".padEnd(7)} | ${"Value".padEnd(5)} | ${`Pres. (2x)`.padEnd(10)} | ${`Wine (3x)`.padEnd(10)} | ${`Pickle (1x)`.padEnd(10)} | ${`Dried (5x)`.padEnd(10)}`);

    console.log("------------------------------------------------------------------------------------------------------")
    global.CROP_DEFINITIONS.forEach((crop) => {
        let value = calculatePrice(crop);
        if (!crop.blocked) {
            console.log(` ${`${mapSeasonsToIcons(crop.seasons)} - ${formatItemName(crop.item)}`.padEnd(26)} | ${`${crop.growDays} / ${crop.regrowDays ? crop.regrowDays : "-"}`.padEnd(12)} | ${`${crop.dropCount.toString()}`.padEnd(7)} | ${`${value}`.padEnd(5)} | ${`${crop.products.includes("preserves") ? calculatePreservesValue(value) : "_"}`.padEnd(10)} | ${`${crop.products.includes("wine") ? calculateWineValue(value) : "-"}`.padEnd(10)} | ${`${crop.products.includes("pickle") ? calculatePickleValue(value) : "-"}`.padEnd(10)} | ${`${crop.products.includes("dried") ? calculateDriedValue(value) : "-"}`.padEnd(10)} `);
        }
    })
}

let foodMap = new Map();
foodMap.set("minecraft:air", 0)
global.MILK.forEach((x) => foodMap.set(x.item, x.value))
global.MEAT.forEach((x) => foodMap.set(x.item, x.value))
global.FISH.forEach((x) => foodMap.set(x.item, x.value))
global.FLOWERS.forEach((x) => foodMap.set(x.item, x.value))
global.MISC_FOOD.forEach((x) => foodMap.set(x.item, x.value))
global.MISC_ARTISAN.forEach((x) => foodMap.set(x.item, x.value))
global.MISC_ANIMAL_PRODUCTS.forEach((x) => foodMap.set(x.item, x.value))
foodMap.set("minecraft:gold_nugget", 3)
foodMap.set("minecraft:bowl", 1)
foodMap.set("minecraft:glass_bottle", 1)

ServerEvents.generateData('after_mods', (e) => {
    let data = { values: {} }
    let baseCropValue;
    global.CROP_DEFINITIONS.forEach((crop) => {
        if (!crop.blocked) {
            baseCropValue = calculatePrice(crop)
            data.values[crop.item] = global.getSaleData(baseCropValue, [])
            foodMap.set(crop.item, baseCropValue);
            if (crop.storageBlock) {
                foodMap.set(crop.storageBlock, baseCropValue * 9);
                data.values[crop.storageBlock] = global.getSaleData(baseCropValue * 9, [])
            }
            if (crop.brokenBlock) data.values[crop.brokenBlock] = global.getSaleData(Math.round(baseCropValue / 9), [])
            if (crop.products.includes("preserves")) {
                data.values[`society:${crop.item.path}_preserves`] = global.getSaleData(calculatePreservesValue(baseCropValue), [])
                foodMap.set(`society:${crop.item.path}_preserves`, calculatePreservesValue(baseCropValue));
            }
            if (crop.products.includes("wine") && crop.wine) data.values[crop.wine] = global.getSaleData(calculateWineValue(baseCropValue), ["wine"])
            if (crop.products.includes("pickle")) {
                let pickleValue = calculatePickleValue(baseCropValue);
                foodMap.set(`society:pickled_${crop.item.path}`, pickleValue)
                data.values[`society:pickled_${crop.item.path}`] = global.getSaleData(pickleValue, [])
            }
            if (crop.products.includes("dried")) data.values[crop.dried ? crop.dried : `society:dried_${crop.item.path}`] = global.getSaleData(calculateDriedValue(baseCropValue), [])
        }
    })
    global.FORAGE_CROPS.forEach((crop) => {
        data.values[crop.item] = global.getSaleData(crop.value, [])
        foodMap.set(crop.item, crop.value);
        if (crop.storageBlock) {
            foodMap.set(crop.storageBlock, baseCropValue * 9);
            data.values[crop.storageBlock] = global.getSaleData(baseCropValue * 9, [])
        }
        if (crop.brokenBlock) data.values[crop.brokenBlock] = global.getSaleData(Math.round(crop.value / 9), [])
        if (crop.products.includes("preserves")) data.values[`society:${crop.item.path}_preserves`] = global.getSaleData(calculatePreservesValue(crop.value), [])
        if (crop.products.includes("wine") && crop.wine) {
            data.values[crop.wine] = global.getSaleData(calculateWineValue(crop.value), ["wine"]);
            cozyCafeDishGenerator(crop.wine, calculateWineValue(crop.value), "artisan", "drink");
        }
        if (crop.products.includes("pickle")) data.values[crop.pickle ? crop.pickle : `society:pickled_${crop.item.path}`] = global.getSaleData(calculatePickleValue(crop.value), [])
        if (crop.products.includes("dried")) data.values[crop.dried ? crop.dried : `society:dried_${crop.item == "nomansland:shelf_mushroom" ? "saddle_mushroom" : crop.item.path}`] = global.getSaleData(calculateDriedValue(crop.value), [])
    })
    global.MUSHROOMS.forEach((crop) => {
        data.values[crop.item] = global.getSaleData(crop.value, [])
        data.values[crop.dried ? crop.dried : `society:dried_${crop.item.path}`] = global.getSaleData(calculateDriedValue(crop.value), [])
        foodMap.set(crop.item, crop.value);
    })
    global.EGGS.forEach((egg) => {
        data.values[egg.item] = global.getSaleData(egg.value, [])
        if (egg.mayo) data.values[egg.mayo] = global.getSaleData(calculateMayoValue(egg.value), [])
    })
    global.MILK.forEach((milk) => {
        data.values[milk.item] = global.getSaleData(milk.value, [])
        if (milk.cheese) data.values[milk.cheese] = global.getSaleData(calculateCheeseValue(milk.value), [])
        if (milk.lgMilk) data.values[milk.lgMilk] = global.getSaleData(milk.value * 4, [])
        if (milk.lgCheese) data.values[milk.lgCheese] = global.getSaleData(calculateCheeseValue(milk.value * 4), [])
    })
    global.MEAT.forEach((meat) => {
        data.values[meat.item] = global.getSaleData(meat.value, [])
    })
    global.MISC_ANIMAL_PRODUCTS.forEach((product) => {
        data.values[product.item] = global.getSaleData(product.value, [])
    })
    global.MISC_FORAGING.forEach((forage) => {
        data.values[forage.item] = global.getSaleData(forage.value, [])
    })
    global.MISC_ARTISAN.forEach((product) => {
        data.values[product.item] = global.getSaleData(product.value, [])
    })
    global.LOGS.forEach((log) => {
        data.values[log.item] = global.getSaleData(log.value, [])
        if (!log.no_stripped) data.values[`${log.item.namespace}:stripped_${log.item.path}`] = global.getSaleData(log.value, [])
    })
    global.MINERALS.forEach((mineral) => {
        data.values[mineral.item] = global.getSaleData(mineral.value, [])
        if (mineral.storageBlock) data.values[mineral.storageBlock] = global.getSaleData(mineral.value * 9, [])
        data.values[`society:pristine_${mineral.item.path}`] = global.getSaleData(calculatePristineValue(mineral.value), [])
    })
    global.GEMS.forEach((mineral) => {
        data.values[mineral.item] = global.getSaleData(mineral.value, [])
        if (mineral.storageBlock) data.values[mineral.storageBlock] = global.getSaleData(mineral.value * 9, [])
        data.values[`society:pristine_${mineral.item.path}`] = global.getSaleData(calculatePristineValue(mineral.value), [])
    })
    global.METALS.forEach((rawMetal) => {
        data.values[rawMetal.item] = global.getSaleData(rawMetal.value, [])
        if (rawMetal.storageBlock) data.values[rawMetal.storageBlock] = global.getSaleData(rawMetal.value * 9, [])
        if (rawMetal.ingot) data.values[rawMetal.ingot] = global.getSaleData(Math.floor(rawMetal.value * 1.5), [])
        if (rawMetal.ingotBlock) data.values[rawMetal.ingotBlock] = global.getSaleData(Math.floor(rawMetal.value * 1.5) * 9, [])
    })
    global.ARTIFACTS.forEach((mineral) => {
        data.values[mineral.item] = global.getSaleData(mineral.value, [])
    })
    global.FLOWERS.forEach((flower) => {
        data.values[flower.item] = global.getSaleData(flower.value, [])
    })
    let bugObj = {}
    global.BUGS.forEach((bug) => {
        bugObj[bug.item] = bug.value;
    })
    data.values["bugsnatch:bug"] = global.getSaleData(0, [], {
        "type": "society:bugsnatch_processor",
        "bugs": bugObj
    })
    let butterflyObj = {}
    let mothObj = {}
    global.LONGWINGS.forEach((wing) => {
        if (wing.type == "butterfly") {
            butterflyObj[wing.variant] = Math.round((16 - wing.rarity) * 78);
        } else {
            mothObj[wing.variant] = Math.round((16 - wing.rarity) * 78);
        }
    })
    data.values["longwings:butterfly"] = global.getSaleData(0, [], {
        "type": "society:longwings_processor",
        "variants": butterflyObj
    });
    data.values["longwings:moth"] = global.getSaleData(0, [], {
        "type": "society:longwings_processor",
        "variants": mothObj
    });
    // Roe: roundPrice(Math.floor(fish.value / 3) + 16),
    // Aged Roe: roundPrice((Math.floor(fish.value / 3) + 16) * 15)
    global.FISH.forEach((fish) => {
        data.values[fish.item] = global.getSaleData(fish.value, [])
        let mappedItemName = global.getFishMappedItemName(fish.item);
        data.values[`society:smoked_${mappedItemName}`] = global.getSaleData(calculateSmokeFishedValue(fish.value), [])
        cozyCafeDishGenerator(`society:smoked_${mappedItemName}`, calculateSmokeFishedValue(fish.value), "artisan");
    })
    // Dish Calculation very last probably idk
    for (const { dish, ingredients, cookedCount, type } of dishes) {
        let value = calculateDishValue(ingredients, cookedCount, type);
        if (isNaN(value)) console.log(`[SELLING BIN CALC ERROR]: NAN found for cooked dish ${dish}`)
        else data.values[dish] = global.getSaleData(value, []);
        foodMap.set(dish, value);
        cozyCafeDishGenerator(dish, value, "artisan");
    }
    e.json('selling_bin:data_maps/item/selling_bin_value.json', data)
})
const addCookingPotRecipe = (e, output, inputArray, container) => {
    output = Item.of(output);
    container = container ? Item.of(container) : undefined;
    e.custom({
        type: "farmersdelight:cooking",
        cookingtime: inputArray.length * 200,
        experience: 0,
        ingredients: makeJsonIngredients(inputArray, undefined, { splitCounts: true }),
        container: container,
        recipe_book_tab: "meals",
        result: output
    })
}
const addOvenRecipe = (e, output, inputArray, container) => {
    output = Item.of(output);
    container = container ? Item.of(container) : undefined;
    e.custom({
        type: "culturaldelights:baking",
        cookingtime: inputArray.length * 400,
        experience: 0,
        ingredients: makeJsonIngredients(inputArray, undefined, { splitCounts: true }),
        result: output
    })
}
const addMixingRecipe = (e, output, inputArray, isWater) => {
    let ingredients = []
    inputArray.forEach((input) => ingredients.push({ item: input }))
    if (isWater) ingredients.push({
        type: "neoforge:single",
        amount: 250,
        fluid: "minecraft:water"
    })
    e.custom(
        {
            type: "create:mixing",
            ingredients: ingredients,
            results: [output]
        });
}
const addMillingRecipe = (e, output, input) => {
    e.custom({
        type: "create:milling",
        ingredients: [
            {
                item: input
            }
        ],
        processing_time: 50,
        results: [output]
    })
}
const addChoppingRecipe = (e, output, input) => {
    let ingredients = [];
    if (input.includes("#")) {
        ingredients.push({ tag: input.substring(1, input.length) })
    } else {
        ingredients.push({ item: input })
    }
    e.custom({
        type: "farmersdelight:cutting",
        ingredients: ingredients,
        result: [{ item: output }],
        tool: [
            {
                "type": "farmersdelight:item_ability",
                "action": "knife_dig"
            },
            {
                "tag": "c:tools/knife"
            }
        ]
    });
}
ServerEvents.recipes((e) => {
    for (const { dish, ingredients, cookedCount, container, type } of dishes) {
        e.remove({ output: dish });
        if (type == "cooking_pot") {
            addCookingPotRecipe(e, { id: dish, count: cookedCount }, ingredients.filter((x) => x !== "minecraft:air"));
        }
        if (type == "oven") {
            addOvenRecipe(e, { id: dish, count: cookedCount }, ingredients.filter((x) => x !== "minecraft:air"));
        }
        if (type == "milling") {
            addMillingRecipe(e, { id: dish, count: cookedCount }, ingredients.filter((x) => x !== "minecraft:air")[0]);
        }
        if (type == "chopping") {
            addChoppingRecipe(e, { id: dish, count: cookedCount }, ingredients.filter((x) => x !== "minecraft:air")[0]);
        }
        if (type.includes("mixing")) {
            addMixingRecipe(e, { id: dish, count: cookedCount }, ingredients.filter((x) => x !== "minecraft:air"), type.includes("water"));
        }
        if (type == "crafting_shapeless") {
            e.shapeless(`${cookedCount}x ${dish}`, ingredients)
        }
    }
});
const addClassificationTags = (e, productType, registryArray) => {
    registryArray.forEach((registryItem) => {
        e.add(`society:${productType}_product`, registryItem.item);
        if (registryItem.storageBlock) e.add(`society:${productType}_product`, registryItem.storageBlock);
        if (registryItem.classifications) {
            registryItem.classifications.forEach((classific) => {
                let resolvedTag;
                switch (classific) {
                    case "fruit":
                        resolvedTag = 'c:foods/fruit';
                        break;
                    case "berry":
                        resolvedTag = 'c:foods/berry';
                        break;
                    case "mushroom":
                        resolvedTag = "minecraft:mushroom";
                        break;
                    case "vegetable":
                        resolvedTag = 'c:foods/vegetable'
                        break;
                    default:
                        resolvedTag = `society:${classific}`;
                };
                e.add(resolvedTag, registryItem.item);
                if (registryItem.storageBlock) e.add(resolvedTag, registryItem.storageBlock);
            });
        };
    });
}
const addProductTypeTags = (e, productType, registryArray) => {
    registryArray.forEach((registryItem) => {
        e.add(`society:${productType}_product`, registryItem.item);
    });
}
ServerEvents.tags('item', (e) => {
    dishes.forEach((dish) => !dish.notDish && e.add('society:dish', dish.dish))
    addClassificationTags(e, "farmer", global.CROP_DEFINITIONS);
    addClassificationTags(e, "farmer", global.CROP_DEFINITIONS);
    addProductTypeTags(e, "farmer", global.MISC_ANIMAL_PRODUCTS);
    addProductTypeTags(e, "farmer", global.MEAT);
    addProductTypeTags(e, "farmer", global.MILK);
    addProductTypeTags(e, "farmer", global.EGGS);
    addClassificationTags(e, "farmer", global.FORAGE_CROPS);
    addClassificationTags(e, "farmer", global.FLOWERS);
    addClassificationTags(e, "farmer", global.MUSHROOMS,);
    addProductTypeTags(e, "farmer", global.MISC_FORAGING);
    addProductTypeTags(e, "farmer", global.LOGS);
    addProductTypeTags(e, "farmer", global.BUGS);
    addProductTypeTags(e, "farmer", global.LONGWINGS);

    addProductTypeTags(e, "geologist", global.METALS);
    addProductTypeTags(e, "geologist", global.GEMS);
    addProductTypeTags(e, "geologist", global.MINERALS);
    addProductTypeTags(e, "geologist", global.MISC_GEOLOGIST);


    addProductTypeTags(e, "artisan", global.MISC_ARTISAN);

    addProductTypeTags(e, "adventurer", global.ARTIFACTS);

    addProductTypeTags(e, "fish", global.FISH);
})

LootJS.lootTables((e) => {
    global.CROP_DEFINITIONS.forEach((crop) => {
        if (!crop.blocked && crop.cropBlock) {
            e.modifyBlockTables(crop.cropBlock).modifyEntry((entry) => {
                if (entry.isItem() && entry.item.id === crop.item) {
                    entry.getFunctions();
                    entry.setCount(crop.dropCount)
                } else {
                    return LootEntry.empty();
                }
                return entry

            })
        }
    })
});

// Cozy cafe stuff is datagen'd in files. Yeah it's odd to mix virtual and file datapacks but w/e

const blacklist = ['herbalbrews:dried_green_tea', 'unusualfishmod:raw_aero_mono_stick', 'herbalbrews:dried_black_tea', 'herbalbrews:dried_oolong_tea'];
const dessertBlacklist = ['veggiesdelight:sweet_potato_pancakes', 'farmersdelight:shepherds_pie_block', 'farmersdelight:honey_glazed_ham', 'farmersdelight:honey_glazed_ham_block', 'farmersdelight:shepherds_pie'];

let cozyCafeDishGenerator = (dish, value, productType, categoryOverride) => {
    if (!global.RUN_DATAGEN) return;
    if (blacklist.includes(dish)) return;
    let category = "main";
    if (!dessertBlacklist.includes(dish)) {
        ['misslilitu_biscuit', 'icecream', "popsicle", "jam", "tart", "sorbet", "muffin", "candy", "candied", "pie", "cake", "Slice of", "cookie", "pudding", "jam", "jelly", "sweet", "tart", "chocolate", "snow", "gateau", "custard", "honey"].forEach((keyword) => {
            if (dish.path.includes(keyword)) category = "dessert"
        });
    }
    ["bottle", "drink", "cocktail", "eggnog", "coffee", "latte", "shake", "_tea", "water", "juice", "cider", "hot_cocoa"].forEach((keyword) => {
        if (dish.path.includes(keyword)) category = "drink"
    });


    let bottleDrink = ['create:builders_tea', "herbalbrews:green_tea", "herbalbrews:black_tea", "herbalbrews:hibiscus_tea", "herbalbrews:lavender_tea", "herbalbrews:coffee", "herbalbrews:milk_coffee", "herbalbrews:rooibos_tea", "herbalbrews:oolong_tea", "herbalbrews:yerba_mate_tea", "herbalbrews:cinnamon_coffee", "herbalbrews:hazelnut_coffee", "herbalbrews:chai_tea"];
    let bowlFood = [];
    let modid = dish.split(':')[0];
    let finalizedPrice = Math.round(value * 1.5);
    let menuJson = {};

    menuJson.item = dish;
    menuJson.category = categoryOverride || category;
    menuJson.price = finalizedPrice;
    menuJson.mult_attribute = productType;
    menuJson.flavors = [];
    menuJson.themes = [];
    if (bottleDrink.includes(dish)) menuJson.bottle_drink = true;
    if (bowlFood.includes(dish)) menuJson.bowl_food = true;
    if (Item.of(dish).hasTag('society:wine')) {
        menuJson.bottle_drink = true;
        menuJson.bottle = "kaleidoscope_tavern:empty_bottle"
    }
    try {
        JsonIO.write(`kubejs/data/cozycafe/menu/${modid}/${dish.split(":")[1]}.json`, menuJson);
    } catch (err) {
        console.error(`Failed to write JSON for ${modid}: ${err}`);
    }
}