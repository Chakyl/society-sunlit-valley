
const changeBiome = (player, server, level, biome) => {
    const radius = 8;

    const centerPos = player.blockPosition()
    if (centerPos.y - radius <= level.minBuildHeight) {
        player.setStatusMessage(Component.literal("You're too low in the world use this!").red())
        return;
    }
    const minX = centerPos.x - radius;
    const minY = centerPos.y - radius;
    const minZ = centerPos.z - radius;

    const maxX = centerPos.x + radius;
    const maxY = centerPos.y + radius;
    const maxZ = centerPos.z + radius;


    server.runCommandSilent(`fillbiome ${minX} ${minY} ${minZ} ${maxX} ${maxY} ${maxZ} ${biome}`);
    // Debug pointsa
    // server.runCommandSilent(`setblock ${minX} ${minY} ${minZ} glowstone`);
    // server.runCommandSilent(`setblock ${maxX} ${maxY} ${maxZ} glowstone`);
    server.runCommandSilent(`playsound minecraft:entity.zombie_villager.cure block @a ${player.x} ${player.y} ${player.z}`);
    server.runCommandSilent(`playsound botania:unholy_cloak block @a ${player.x} ${player.y} ${player.z}`);
    for (let pos of BlockPos.betweenClosed(new BlockPos(minX, minY, minZ), [maxX, maxY, maxZ])) {
        if (Math.random() < 0.25 && (pos.x == minX || pos.x == maxX || pos.y == minY || pos.y == maxY || pos.z == minZ || pos.z == maxZ)) {
            let scannedBlock = level.getBlock(pos);
            if (scannedBlock.id == "minecraft:air") {
                scannedBlock.set("quark:cloud");
            }
        }
        level.spawnParticles(
            "snowyspirit:glow_light",
            true,
            pos.x + 0.5,
            pos.y + 0.5,
            pos.z + 0.5,
            0.5 * rnd(1, 4),
            0.5 * rnd(1, 4),
            0.5 * rnd(1, 4),
            1,
            0.01
        );
    }

    player.setStatusMessage(Component.literal(`The area around you transformed into a ${Component.translatable(`biome.${biome.replace(":", ".")}`).getString()}!`).green())
}

ItemEvents.foodEaten('bakery:strawberry_cupcake', (e) => {
    const { player, server, level, item } = e;
    if (!item.nbt || !item.nbt.contains('biome')) return;
    const biomeId = item.nbt.getString('biome');
    changeBiome(player, server, level, biomeId);
});

ItemEvents.foodEaten('veggiesdelight:sweet_potato_cupcake', (e) => {
    const { player, server, level, item } = e;
    if (!item.nbt || !item.nbt.contains('biome')) return;
    const biomeId = item.nbt.getString('biome');
    changeBiome(player, server, level, biomeId);
    const centerPos = player.blockPosition()
     server.runCommandSilent(`place template society:sculk_altar ${centerPos.x - 10} ${centerPos.y - 4} ${centerPos.z - 10} none none`);
});
