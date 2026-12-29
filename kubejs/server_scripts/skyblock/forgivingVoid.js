PlayerEvents.tick((e) => {
    const player = e.player;
    if (player.age % 40 == 0 && player.y <= player.level.minBuildHeight + 2 && player.level.dimension === "minecraft:overworld") {
        const server = player.getServer();
        player.potionEffects.add("minecraft:slow_falling", 20, 3, true, false);
        player.potionEffects.add("minecraft:slowness", 310, 3, true, false);
        player.potionEffects.add("minecraft:darkness", 310, 0, true, false);
        global.teleportHome(player, server, player.level);
        server.runCommandSilent(`playsound trials:breeze_idle_air block @a ${player.x} ${player.y} ${player.z}`);
    }
});
