console.info("[SOCIETY] farmingLoot.js loaded");

const cropCollectorDenied = [
  "orchard:apple",
  "orchard:cherry",
  "orchard:orange",
  "orchard:peach",
  "orchard:plum",
  "orchard:hazelnut",
  "orchard:pawpaw",
  "orchard:banana",
  "orchard:cinnamon",
  "orchard:dragonfruit",
  "orchard:mango",
  "orchard:starfruit",
  "orchard:lychee",
  "orchard:lemon",
  "orchard:passionfruit",
];
let cropBlocks = global.CROP_DEFINITIONS.filter((item) => item.cropBlock !== undefined).map((item) => item.cropBlock);
const checkMaxGrown = (destroyedBlock) => {
  return destroyedBlock.blockState.block.isMaxAge(destroyedBlock.blockState);
};
// // Mastery
// e.addBlockModifier(cropBlocks)
//   .hasAnyStage("husbandry_mastery")
//   .apply((c) => {
//     if (checkMaxGrownWithChance(c.destroyedBlock, 0.005)) {
//       c.addLoot("society:placeholder");
//     }
//   });
// e.addBlockModifier(cropBlocks)
//   .hasAnyStage("husbandry_mastery")
//   .apply((c) => {
//     if (checkMaxGrownWithChance(c.destroyedBlock, 0.003)) {
//       c.addLoot("society:animal_cracker");
//     }
//   });
// e.addBlockModifier(cropBlocks)
//   .hasAnyStage("farming_mastery")
//   .apply((c) => {
//     if (checkMaxGrownWithChance(c.destroyedBlock, 0.005)) {
//       c.addLoot("atmospheric:grimwood_sapling");
//     }
//   });
const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;


LootJS.modifiers((e) => {
  console.log(cropBlocks)
  e.addBlockModifier(cropBlocks)
    .removeLoot("#c:seeds");

  e.addBlockModifier(cropBlocks)
    .modifyLoot(Ingredient.all, (itemStack) => {
      let dropCount = global.CROP_DEFINITIONS.find((def) => def.item === itemStack.id);
      if (Array.isArray(dropCount)) {
        itemStack.setCount(randomBetween(dropCount[0], dropCount[1]));
      } else if (dropCount > 1) {
        itemStack.setCount(dropCount);
      }
      return itemStack;
    });

  e.addBlockModifier(cropBlocks)
    .hasAnyStage("crop_collector")
    .modifyLoot(Ingredient.all, (itemStack) => {
      if (!cropCollectorDenied.includes(itemStack.id))
        itemStack.setCount(itemStack.getCount() * 2);
      return itemStack;
    });

  e.addBlockModifier(cropBlocks)
    .hasAnyStage("paradise_crop")
    .modifyLoot(Ingredient.all, (itemStack) => {
      if (!cropCollectorDenied.includes(itemStack.id))
        itemStack.setCount(itemStack.getCount() + 1);
      return itemStack;
    });

  e.addBlockModifier(cropBlocks)
    .hasAnyStage("sticky_crops")
    .randomChance(0.02)
    .containsLoot("*")
    .addLoot("society:pine_tar");

  e.addBlockModifier(cropBlocks)
    .hasAnyStage("farming_lvl_8")
    .randomChance(0.05)
    .containsLoot("*")
    .addLoot("society:plant_nutrients");

  e.addBlockModifier(cropBlocks)
    .randomChance(0.25)
    .matchCustomCondition({
      condition: "minecraft:location_check",
      offsetY: -1,
      predicate: {
        block: {
          blocks: ["sunrisegardening:bountiful_fertilized_farmland"],
        },
      },
    })
    .modifyLoot(Ingredient.all, (itemStack) => {
      itemStack.setCount(itemStack.getCount() + 1);
      return itemStack;
    });
  e.addBlockModifier("minecraft:clay")
    .matchTool("#c:tools")
    .matchTool(ItemFilter.hasEnchantment("minecraft:silk_touch").negate())
    .hasAnyStage("farming_lvl_6")
    .randomChance(0.25)
    .addLoot("nomansland:resin");
});
