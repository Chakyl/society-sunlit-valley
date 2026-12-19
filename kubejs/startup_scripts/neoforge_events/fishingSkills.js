const Fluids = Java.loadClass("net.minecraft.world.level.material.Fluids");
global.handleFish = (e) => {
    const player = e.getEntity();
    if (!player) return;

    let experience = 100;
    let crateFiend = player.stages.has("crate_fiend");
    let droppedItem;
    e.getDrops().forEach((drop) => {
        if (drop.has('quality_food:quality')) {
            experience += (50 * drop.get('quality_food:quality').level());
        }
        if (crateFiend && drop.hasTag("society:fishing_crate")) {
            droppedItem = level.createEntity("item");
            droppedItem.item = drop.id;
            droppedItem.count = drop.count;
            droppedItem.setPosition(player.x, player.y + 0.5, player.z);
            droppedItem.spawn();
        }
    });
    global.giveExperience(player.server, player, "fishing", experience);

    if (!player.stages.has("fishing_lvl_6")) return;
    if (Math.random() >= 0.1) return;

    const hook = e.getHookEntity();
    if (!hook) return;

    const pos = hook.blockPosition();
    const level = player.level;
    const biomeTags = level.getBiome(pos)
        .tags()
        .map((tagkey) => tagkey.location())
        .toList().toString()

    let inLava = hook.isInLava(); // This shit doesn't work
    if (!inLava) {
        for (const checkPos of BlockPos.betweenClosed(pos.getX() - 1, pos.getY() - 1, pos.getZ() - 1, pos.getX() + 1, pos.getY() + 1, pos.getZ() + 1)) {
            let fluid = level.getFluidState(checkPos).getType();
            if (fluid == Fluids.LAVA || fluid == Fluids.FLOWING_LAVA) {
                inLava = true;
                break;
            }
        }
    }

    let jelly;
    if (inLava) {
        jelly = Item.of("society:lava_jelly");
    } else if (biomeTags.includes("minecraft:is_ocean") || biomeTags.includes("minecraft:is_beach")) {
        jelly = Item.of("society:ocean_jelly");
    } else if (biomeTags.includes("minecraft:is_river")) {
        jelly = Item.of("society:river_jelly");
    }
    if (jelly) {
        droppedItem = level.createEntity("item");
        droppedItem.item = jelly;
        droppedItem.setPosition(player.x, player.y + 0.5, player.z);
        droppedItem.spawn();
    }
};

NativeEvents.onEvent("net.neoforged.neoforge.event.entity.player.ItemFishedEvent", (e) => {
    global.handleFish(e);
});