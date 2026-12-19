BlockEvents.broken(["minecraft:grass_block", "minecraft:dirt"], (e) => {
  const { player, block } = e;
  if (Math.random() < 0.05 && player.stages.has("farming_lvl_3")) {
    block.popItem("society:sturdy_root");
  }
});
