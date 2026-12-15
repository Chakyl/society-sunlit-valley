
const $AnimalPetEvent = Java.loadClass('com.github.mnesikos.husbandry.modevents.AnimalPetEvent')
const $AnimalFedEvent = Java.loadClass('com.github.mnesikos.husbandry.modevents.AnimalFedEvent')
const $AnimalForagedEvent = Java.loadClass('com.github.mnesikos.husbandry.modevents.AnimalForagedEvent')
const $AnimalMilkedEvent = Java.loadClass('com.github.mnesikos.husbandry.modevents.AnimalMilkedEvent')

NativeEvents.onEvent($AnimalPetEvent, (event) => {
    let player = event.player;
    let affection = event.affection;
    if (player && player.level && player.level.server) {
        global.giveExperience(player.level.server, player, "husbandry", Math.round(affection / 100) * 5);
    }
})

NativeEvents.onEvent($AnimalFedEvent, (event) => {
    let player = event.player;
    let affection = event.affection;
    if (player && player.level && player.level.server) {
        global.giveExperience(player.level.server, player, "husbandry", Math.round(affection / 100) * 20);
    }
})

NativeEvents.onEvent($AnimalForagedEvent, (event) => {
    let player = event.player;
    let affection = event.affection;
    if (player && player.level && player.level.server) {
        global.giveExperience(player.level.server, player, "husbandry", Math.round(affection / 100) * 50);
    }
})

NativeEvents.onEvent($AnimalMilkedEvent, (event) => {
    let player = event.player;
    let affection = event.affection;
    if (player && player.level && player.level.server) {
        global.giveExperience(player.level.server, player, "husbandry", Math.round(affection / 100) * 50);
    }
})