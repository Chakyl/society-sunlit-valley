const $SimpleHarvestEvent= Java.loadClass('org.violetmoon.quark.api.event.SimpleHarvestEvent')

NativeEvents.onEvent($SimpleHarvestEvent, (e) => {
    const { level, entity, blockState } = e;
    if (level.isClientSide()) return;
    if (entity && entity.isPlayer()) {
        let cropDef = global.CROP_DEFINITIONS.find((def) => def.cropBlock === blockState.id);
        if (cropDef && level.server) global.giveExperience(level.server, entity, "farming", cropDef.growDays * 15);
    }
})
BlockEvents.rightClicked('sunrisegardening:tilled_soil', (e) => {
    const { player, server, item, hand } = e;
    if (hand == "MAIN_HAND") {
        if (!player) return;
        if (!item.hasTag('c:seeds')) return;
            global.giveExperience(server, player, "farming", 20);
    }
})

BlockEvents.rightClicked((e) => {
    const { block, player, server, hand, item, level } = e;
    if (hand == "MAIN_HAND") {
        if (block.hasTag('artisan_machines:machines') && block.properties.state == "harvestable") {
            global.giveExperience(server, player, "farming", 100);
        }
    }
});

// const $SoilTilledEvent = Java.loadClass('io.github.chakyl.sunrisegardening.modevents.SoilTilledEvent')

// NativeEvents.onEvent($SoilTilledEvent, (e) => {
//     const { blockState, player } = e;
//     if (Math.random() < 0.1 && player.stages.has("farming_lvl_3")) {
//         player.give('society:sturdy_root')
//     }
// })