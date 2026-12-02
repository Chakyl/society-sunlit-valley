const $SoilTilledEvent = Java.loadClass('io.github.chakyl.sunrisegardening.modevents.SoilTilledEvent')

NativeEvents.onEvent($SoilTilledEvent, (e) => {
    const { blockState, player } = e;
    if (Math.random() < 0.1 && player.stages.has("farming_lvl_3")) {
        player.give('society:sturdy_root')
    }
})