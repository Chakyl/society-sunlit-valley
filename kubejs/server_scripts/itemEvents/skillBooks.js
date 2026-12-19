
ItemEvents.rightClicked([
    "society:alias_moss",
    "society:animal_fancy",
    "society:banana_karenina",
    "society:brine_and_punishment",
    "society:bluegill_meridian",
    "society:bullfish_jobs",
    "society:canadian_and_famous",
    "society:first_aid_guide",
    "society:hitting_hard_and_soft",
    "society:no_name_for_the_sheep",
    "society:intro_to_algorithms",
    "society:paradise_crop",
    "society:slouching_towards_artistry",
    "society:debt_caverns",
    "society:frogs_bounty_bazaar",
    "society:phenomenology_of_treasure",
    "society:slime_contain_protect",
    "society:the_spark_also_rises",
    "society:universal_methods_of_farming",
    "society:wuthering_logs",
    "society:pond_house_five",
    "society:the_quality_of_the_earth",
    "society:the_red_and_the_black",
    "society:women_who_run_with_the_plushies",
    "society:the_metamorphosize",
], (e) => {
    const { player, item, server } = e;
    const stageName = String(item.id).path;
    if (!player.stages.has(stageName)) {
        server.runCommandSilent(
            `puffish_skills skills unlock ${player.username} society:books ${stageName}`
        );
        player.tell(Text.translatable("society.skill_book.learn").green());
        server.runCommandSilent(
            `playsound minecraft:block.enchantment_table.use block @a ${player.x} ${player.y} ${player.z}`
        );
        item.count--;
        global.addItemCooldown(player, item, 20);
    } else {
        player.tell(Text.translatable("society.skill_book.already_learn").red());
        global.addItemCooldown(player, item, 20);
    }
});